<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Page;
use App\Support\SitePayload;
use Inertia\Inertia;
use Inertia\Response;

class StaticPageController extends Controller
{
    public function show(string $slug): Response
    {
        $page = Page::where('slug', $slug)->where('is_published', true)->firstOrFail();

        return Inertia::render('Site/StaticPage', [
            'site' => SitePayload::make(),
            'page' => [
                'title' => $page->title,
                'content' => $page->content,
            ],
        ]);
    }
}
