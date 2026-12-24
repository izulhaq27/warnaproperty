<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\ArticleCategory;
use App\Support\Slug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArticleCategoryController extends Controller
{
    public function index(): Response
    {
        $categories = ArticleCategory::withCount('articles')
            ->orderBy('name')
            ->get()
            ->map(fn (ArticleCategory $category) => [
                'id' => $category->id,
                'name' => $category->name,
                'slug' => $category->slug,
                'articles_count' => $category->articles_count,
            ]);

        return Inertia::render('Admin/ArticleCategories/Index', [
            'categories' => $categories,
            'status' => session('status'),
            'error' => session('error'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:120', 'alpha_dash', Rule::unique('article_categories', 'slug')],
        ]);

        $data['slug'] = $data['slug'] ?? Slug::unique(ArticleCategory::class, $data['name']);

        ArticleCategory::create($data);

        return back()->with('status', 'Kategori berhasil ditambahkan.');
    }

    public function update(Request $request, ArticleCategory $articleCategory): RedirectResponse
    {
        $data = $request->validate([
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:120', 'alpha_dash', Rule::unique('article_categories', 'slug')->ignore($articleCategory->id)],
        ]);

        $data['slug'] = $data['slug'] ?? $articleCategory->slug;

        $articleCategory->update($data);

        return back()->with('status', 'Kategori berhasil diperbarui.');
    }

    public function destroy(ArticleCategory $articleCategory): RedirectResponse
    {
        if ($articleCategory->articles()->exists()) {
            return back()->with('error', 'Kategori ini masih dipakai oleh artikel. Pindahkan atau hapus artikelnya terlebih dahulu.');
        }

        $articleCategory->delete();

        return back()->with('status', 'Kategori berhasil dihapus.');
    }
}
