<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/**
 * Dasar untuk modul "daftar sederhana yang bisa diurutkan"
 * (Keunggulan, Statistik, Langkah KPR, FAQ, Media Sosial). Subclass cukup
 * mendefinisikan model, judul, nama route, dan daftar field.
 */
abstract class ContentListController extends Controller
{
    /** @return class-string<\Illuminate\Database\Eloquent\Model> */
    abstract protected function modelClass(): string;

    abstract protected function title(): string;

    /** Awalan nama route, mis. "admin.features" */
    abstract protected function routeBase(): string;

    /**
     * Tiap field: key, label, type (text|textarea|select|checkbox), rules,
     * dan opsional hint / options (untuk select).
     */
    abstract protected function fields(): array;

    protected function description(): ?string
    {
        return null;
    }

    /** Hook: ubah/lengkapi data yang sudah tervalidasi sebelum disimpan. */
    protected function prepare(array $data): array
    {
        return $data;
    }

    public function index(): Response
    {
        $model = $this->modelClass();
        $keys = array_merge(['id', 'sort_order'], array_column($this->fields(), 'key'));

        $items = $model::orderBy('sort_order')
            ->orderBy('id')
            ->get()
            ->map(fn ($item) => $item->only($keys))
            ->values();

        return Inertia::render('Admin/Content/Index', [
            'config' => [
                'title' => $this->title(),
                'description' => $this->description(),
                'routeBase' => $this->routeBase(),
                'fields' => collect($this->fields())
                    ->map(fn ($field) => Arr::only($field, ['key', 'label', 'type', 'hint', 'options']))
                    ->values(),
            ],
            'items' => $items,
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $model = $this->modelClass();

        $data = $this->payload($request);
        $data['sort_order'] = ((int) $model::max('sort_order')) + 1;

        $model::create($data);

        return back()->with('status', 'Data berhasil ditambahkan.');
    }

    public function update(Request $request, int $id): RedirectResponse
    {
        $model = $this->modelClass();
        $item = $model::findOrFail($id);

        $item->update($this->payload($request));

        return back()->with('status', 'Perubahan disimpan.');
    }

    public function destroy(int $id): RedirectResponse
    {
        $model = $this->modelClass();
        $model::findOrFail($id)->delete();

        return back()->with('status', 'Data berhasil dihapus.');
    }

    /** Geser satu posisi ke atas / bawah, lalu rapikan urutan menjadi 1, 2, 3, ... */
    public function move(Request $request, int $id): RedirectResponse
    {
        $direction = $request->validate([
            'direction' => ['required', Rule::in(['up', 'down'])],
        ])['direction'];

        $model = $this->modelClass();
        $ids = $model::orderBy('sort_order')->orderBy('id')->pluck('id')->map(fn ($value) => (int) $value)->all();

        $index = array_search($id, $ids, true);

        if ($index === false) {
            abort(404);
        }

        $swap = $direction === 'up' ? $index - 1 : $index + 1;

        if ($swap < 0 || $swap >= count($ids)) {
            return back();
        }

        [$ids[$index], $ids[$swap]] = [$ids[$swap], $ids[$index]];

        foreach ($ids as $position => $itemId) {
            $model::whereKey($itemId)->update(['sort_order' => $position + 1]);
        }

        return back();
    }

    private function payload(Request $request): array
    {
        $rules = [];
        foreach ($this->fields() as $field) {
            $rules[$field['key']] = $field['rules'];
        }

        $data = $request->validate($rules);

        foreach ($this->fields() as $field) {
            if (($field['type'] ?? 'text') === 'checkbox') {
                $data[$field['key']] = $request->boolean($field['key']);
            }
        }

        return $this->prepare($data);
    }
}
