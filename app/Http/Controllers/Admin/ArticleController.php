<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ArticleCategory;
use App\Support\Media;
use App\Support\Slug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ArticleController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('q', ''));
        $status = $request->query('status');
        $categoryId = $request->query('category_id');

        $articles = Article::query()
            ->with('category:id,name')
            ->when($search !== '', fn ($query) => $query->where('title', 'like', "%{$search}%"))
            ->when(in_array($status, ['draft', 'published'], true), fn ($query) => $query->where('status', $status))
            ->when($categoryId, fn ($query) => $query->where('article_category_id', $categoryId))
            ->orderByDesc('created_at')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Article $article) => [
                'id' => $article->id,
                'title' => $article->title,
                'category' => $article->category?->name,
                'state' => $this->state($article),
                'published_at' => $article->published_at?->toIso8601String(),
                'thumbnail_url' => Media::url($article->thumbnail),
            ]);

        return Inertia::render('Admin/Articles/Index', [
            'articles' => $articles,
            'categories' => ArticleCategory::orderBy('name')->get(['id', 'name']),
            'filters' => ['q' => $search, 'status' => $status, 'category_id' => $categoryId],
            'status' => session('status'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => null,
            'categories' => ArticleCategory::orderBy('name')->get(['id', 'name']),
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $data['slug'] = $data['slug'] ?? Slug::unique(Article::class, $data['title']);
        $data['user_id'] = $request->user()->id;
        $data = $this->applyPublishRules($data);
        $data['thumbnail'] = $request->hasFile('thumbnail')
            ? Media::store($request->file('thumbnail'), 'articles')
            : null;

        $article = Article::create($data);

        return redirect()
            ->route('admin.articles.edit', $article)
            ->with('status', 'Artikel berhasil dibuat.');
    }

    public function edit(Article $article): Response
    {
        return Inertia::render('Admin/Articles/Form', [
            'article' => [
                'id' => $article->id,
                'article_category_id' => $article->article_category_id,
                'title' => $article->title,
                'slug' => $article->slug,
                'excerpt' => $article->excerpt,
                'content' => $article->content,
                'status' => $article->status,
                'published_at' => $article->published_at?->format('Y-m-d\TH:i'),
                'meta_title' => $article->meta_title,
                'meta_description' => $article->meta_description,
                'thumbnail_url' => Media::url($article->thumbnail),
            ],
            'categories' => ArticleCategory::orderBy('name')->get(['id', 'name']),
            'status' => session('status'),
        ]);
    }

    public function update(Request $request, Article $article): RedirectResponse
    {
        $data = $this->validated($request, $article);

        $data['slug'] = $data['slug'] ?? $article->slug;
        $data = $this->applyPublishRules($data);

        if ($request->hasFile('thumbnail')) {
            Media::delete($article->thumbnail);
            $data['thumbnail'] = Media::store($request->file('thumbnail'), 'articles');
        } else {
            unset($data['thumbnail']);
        }

        $article->update($data);

        return redirect()
            ->route('admin.articles.edit', $article)
            ->with('status', 'Perubahan artikel disimpan.');
    }

    public function destroy(Article $article): RedirectResponse
    {
        Media::delete($article->thumbnail);
        $article->delete();

        return redirect()
            ->route('admin.articles.index')
            ->with('status', 'Artikel berhasil dihapus.');
    }

    /** draft | scheduled (tayang tapi tanggalnya di masa depan) | published */
    private function state(Article $article): string
    {
        if ($article->status === 'draft') {
            return 'draft';
        }

        if ($article->published_at && $article->published_at->isFuture()) {
            return 'scheduled';
        }

        return 'published';
    }

    /** Jika status "published" tetapi tanggal kosong, pakai waktu sekarang. */
    private function applyPublishRules(array $data): array
    {
        $data['published_at'] = $data['published_at'] ?? null;

        if ($data['status'] === 'published' && empty($data['published_at'])) {
            $data['published_at'] = now();
        }

        return $data;
    }

    private function validated(Request $request, ?Article $article = null): array
    {
        return $request->validate([
            'article_category_id' => ['required', 'integer', 'exists:article_categories,id'],
            'title' => ['required', 'string', 'max:200'],
            'slug' => ['nullable', 'string', 'max:220', 'alpha_dash', Rule::unique('articles', 'slug')->ignore($article?->id)],
            'excerpt' => ['nullable', 'string', 'max:500'],
            'content' => ['required', 'string', 'max:100000'],
            'status' => ['required', Rule::in(['draft', 'published'])],
            'published_at' => ['nullable', 'date'],
            'meta_title' => ['nullable', 'string', 'max:200'],
            'meta_description' => ['nullable', 'string', 'max:300'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
        ]);
    }
}
