<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ContactMessageController extends Controller
{
    public function index(Request $request): Response
    {
        $status = $request->query('status');
        $grouped = ContactMessage::selectRaw('status, count(*) as total')
            ->groupBy('status')
            ->pluck('total', 'status');

        $messages = ContactMessage::query()
            ->with(['project:id,name', 'houseType:id,name'])
            ->when(
                in_array($status, ['baru', 'dibaca', 'ditindaklanjuti'], true),
                fn ($query) => $query->where('status', $status)
            )
            ->latest()
            ->paginate(15)
            ->withQueryString()
            ->through(fn (ContactMessage $message) => [
                'id' => $message->id,
                'name' => $message->name,
                'phone' => $message->phone,
                'email' => $message->email,
                'subject' => $message->subject,
                'project' => $message->project?->name,
                'house_type' => $message->houseType?->name,
                'status' => $message->status,
                'created_at' => $message->created_at?->toIso8601String(),
            ]);

        return Inertia::render('Admin/Messages/Index', [
            'messages' => $messages,
            'counts' => [
                'semua' => ContactMessage::count(),
                'baru' => (int) ($grouped['baru'] ?? 0),
                'dibaca' => (int) ($grouped['dibaca'] ?? 0),
                'ditindaklanjuti' => (int) ($grouped['ditindaklanjuti'] ?? 0),
            ],
            'filters' => ['status' => $status],
        ]);
    }

    public function show(ContactMessage $contactMessage): Response
    {
        if ($contactMessage->status === 'baru') {
            $contactMessage->update(['status' => 'dibaca']);
        }

        $contactMessage->load(['project:id,name', 'houseType:id,name']);

        return Inertia::render('Admin/Messages/Show', [
            'message' => [
                'id' => $contactMessage->id,
                'name' => $contactMessage->name,
                'phone' => $contactMessage->phone,
                'email' => $contactMessage->email,
                'subject' => $contactMessage->subject,
                'message' => $contactMessage->message,
                'project' => $contactMessage->project?->name,
                'house_type' => $contactMessage->houseType?->name,
                'status' => $contactMessage->status,
                'created_at' => $contactMessage->created_at?->toIso8601String(),
            ],
        ]);
    }

    public function updateStatus(Request $request, ContactMessage $contactMessage): RedirectResponse
    {
        $data = $request->validate([
            'status' => ['required', Rule::in(['baru', 'dibaca', 'ditindaklanjuti'])],
        ]);

        $contactMessage->update($data);

        return back()->with('status', 'Status pesan diperbarui.');
    }

    public function destroy(ContactMessage $contactMessage): RedirectResponse
    {
        $contactMessage->delete();

        return redirect()
            ->route('admin.messages.index')
            ->with('status', 'Pesan berhasil dihapus.');
    }
}
