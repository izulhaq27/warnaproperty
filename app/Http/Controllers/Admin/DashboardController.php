<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Article;
use App\Models\ContactMessage;
use App\Models\HouseType;
use App\Models\Project;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(): Response
    {
        return Inertia::render('Admin/Dashboard', [
            'stats' => [
                'projects' => Project::count(),
                'house_types' => HouseType::count(),
                'articles' => Article::count(),
                'new_messages' => ContactMessage::where('status', 'baru')->count(),
            ],
            'latestMessages' => ContactMessage::latest()
                ->limit(5)
                ->get(['id', 'name', 'phone', 'subject', 'status', 'created_at']),
        ]);
    }
}
