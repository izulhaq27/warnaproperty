<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\Faq;
use App\Support\SitePayload;
use Inertia\Inertia;
use Inertia\Response;

class FaqPageController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Site/Faq', [
            'site' => SitePayload::make(),
            'faqs' => Faq::where('is_active', true)->orderBy('sort_order')->orderBy('id')->get(['question', 'answer']),
        ]);
    }
}
