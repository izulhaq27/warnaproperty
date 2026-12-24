<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Support\Media;
use App\Support\SitePayload;
use Inertia\Inertia;
use Inertia\Response;

class ArticlePageController extends Controller
{
    public function show(string $slug): Response
    {
        $article = Article::published()
            ->with('category:id,name')
            ->where('slug', $slug)
            ->firstOrFail();

        return Inertia::render('Site/Article', [
            'site' => SitePayload::make(),
            'article' => [
                'title' => $article->title,
                'category' => $article->category?->name,
                'excerpt' => $article->excerpt,
                'content' => $article->content,
                'published_at' => $article->published_at?->toIso8601String(),
                'thumbnail_url' => Media::url($article->thumbnail),
                'meta_title' => $article->meta_title,
                'meta_description' => $article->meta_description,
            ],
        ]);
    }
}
