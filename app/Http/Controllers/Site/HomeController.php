<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\CompanyStat;
use App\Models\Faq;
use App\Models\Feature;
use App\Models\KprStep;
use App\Models\Project;
use App\Support\Media;
use App\Support\SitePayload;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class HomeController extends Controller
{
    public function __invoke(): Response
    {
        $featuredProjects = Project::published()
            ->featured()
            ->withStartingPrice()
            ->with(['houseTypes' => fn ($query) => $query->published()->orderBy('price')->select('id', 'project_id', 'name')])
            ->orderBy('sort_order')
            ->limit(4)
            ->get()
            ->map(function (Project $project) {
                $names = $project->houseTypes->pluck('name')->values();

                return [
                    'id' => $project->id,
                    'name' => $project->name,
                    'slug' => $project->slug,
                    'location' => $project->location,
                    'status' => $project->status,
                    'thumbnail_url' => Media::url($project->thumbnail),
                    'starting_price' => $project->starting_price,
                    'types_label' => $names
                        ->map(fn ($name, $index) => $index === 0 ? $name : Str::after($name, 'Tipe '))
                        ->implode(' & '),
                ];
            });

        $articles = Article::published()
            ->with('category:id,name')
            ->orderByDesc('published_at')
            ->limit(3)
            ->get()
            ->map(fn (Article $article) => [
                'id' => $article->id,
                'title' => $article->title,
                'slug' => $article->slug,
                'category' => $article->category?->name,
                'published_at' => $article->published_at?->toIso8601String(),
                'thumbnail_url' => Media::url($article->thumbnail),
            ]);

        return Inertia::render('Site/Home', [
            'site' => SitePayload::make(),
            'featuredProjects' => $featuredProjects,
            'features' => Feature::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(['title', 'description', 'icon']),
            'stats' => CompanyStat::orderBy('sort_order')->orderBy('id')->get(['label', 'value']),
            'kprSteps' => KprStep::orderBy('sort_order')->orderBy('id')->get(['title', 'description', 'icon']),
            'articles' => $articles,
            'faqs' => Faq::where('is_active', true)
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(['id', 'question', 'answer']),
        ]);
    }
}
