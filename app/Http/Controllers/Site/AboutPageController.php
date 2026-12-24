<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Support\SitePayload;
use Inertia\Inertia;
use Inertia\Response;

class AboutPageController extends Controller
{
    public function __invoke(): Response
    {
        return Inertia::render('Site/About', [
            'site' => SitePayload::make(),
        ]);
    }
}
