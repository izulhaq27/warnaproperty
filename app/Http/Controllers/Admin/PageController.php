<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Support\Slug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

/** Halaman statis: Syarat & Ketentuan, Kebijakan Privasi, dst. */
class PageController extends Controller
{
    public function index(): Response
    {
        $pages = Page::orderBy('title')->get()->map(fn (Page $page) => [
            'id' => $page->id,
            'title' => $page->title,
            'slug' => $page->slug,
            'is_published' => $page->is_published,
            'updated_at' => $page->updated_at?->toIso8601String(),
        ]);

        return Inertia::render('Admin/StaticPages/Index', [
            'pages' => $pages,
            'status' => session('status'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/StaticPages/Form', [
            'page' => null,
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $data['slug'] = $data['slug'] ?? Slug::unique(Page::class, $data['title']);
        $data['is_published'] = $request->boolean('is_published');

        $page = Page::create($data);

        return redirect()
            ->route('admin.pages.edit', $page)
            ->with('status', 'Halaman berhasil dibuat.');
    }

    public function edit(Page $staticPage): Response
    {
        return Inertia::render('Admin/StaticPages/Form', [
            'page' => [
                'id' => $staticPage->id,
                'title' => $staticPage->title,
                'slug' => $staticPage->slug,
                'content' => $staticPage->content,
                'is_published' => $staticPage->is_published,
            ],
            'status' => session('status'),
        ]);
    }

    public function update(Request $request, Page $staticPage): RedirectResponse
    {
        $data = $this->validated($request, $staticPage);

        $data['slug'] = $data['slug'] ?? $staticPage->slug;
        $data['is_published'] = $request->boolean('is_published');

        $staticPage->update($data);

        return redirect()
            ->route('admin.pages.edit', $staticPage)
            ->with('status', 'Perubahan halaman disimpan.');
    }

    public function destroy(Page $staticPage): RedirectResponse
    {
        $staticPage->delete();

        return redirect()
            ->route('admin.pages.index')
            ->with('status', 'Halaman berhasil dihapus.');
    }

    private function validated(Request $request, ?Page $page = null): array
    {
        return $request->validate([
            'title' => ['required', 'string', 'max:150'],
            'slug' => ['nullable', 'string', 'max:160', 'alpha_dash', Rule::unique('pages', 'slug')->ignore($page?->id)],
            'content' => ['required', 'string', 'max:100000'],
        ]);
    }
}
