<?php

namespace App\Http\Controllers\Site;

use App\Http\Controllers\Controller;
use App\Models\HouseType;
use App\Models\Project;
use App\Support\Media;
use App\Support\SitePayload;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class PropertyCatalogController extends Controller
{
    public function __invoke(Request $request): Response
    {
        $selectedProject = $request->query('proyek');
        $selectedCategory = $request->query('kategori');
        $search = trim((string) $request->query('q', ''));

        $projects = Project::published()
            ->orderBy('sort_order')
            ->orderBy('name')
            ->get(['id', 'name', 'slug', 'location']);

        $query = HouseType::published()
            ->whereHas('project', fn ($q) => $q->where('is_published', true))
            ->with(['project:id,name,slug,location', 'galleryImages'])
            ->when($selectedProject, function ($q) use ($selectedProject) {
                $q->whereHas('project', fn ($pq) => $pq->where('slug', $selectedProject));
            })
            ->when($selectedCategory, function ($q) use ($selectedCategory) {
                $q->where('category', $selectedCategory);
            })
            ->when($search !== '', function ($q) use ($search) {
                $q->where(function ($sub) use ($search) {
                    $sub->where('name', 'like', "%{$search}%")
                        ->orWhereHas('project', fn ($pq) => $pq->where('name', 'like', "%{$search}%")->orWhere('location', 'like', "%{$search}%"));
                });
            })
            ->orderBy('price');

        $houseTypes = $query->paginate(12)
            ->withQueryString()
            ->through(fn (HouseType $type) => [
                'id' => $type->id,
                'name' => $type->name,
                'slug' => $type->slug,
                'category' => $type->category,
                'project_name' => $type->project?->name,
                'project_location' => $type->project?->location,
                'bedrooms' => $type->bedrooms,
                'bathrooms' => $type->bathrooms,
                'building_area' => $type->building_area,
                'land_area' => $type->land_area,
                'price' => $type->price,
                'thumbnail_url' => Media::url($type->thumbnail),
                'gallery' => $type->galleryImages
                    ->map(fn ($image) => Media::url($image->image_path))
                    ->filter()
                    ->values(),
            ]);

        return Inertia::render('Site/Properties', [
            'site' => SitePayload::make(),
            'houseTypes' => $houseTypes,
            'projects' => $projects,
            'filters' => [
                'proyek' => $selectedProject ?: '',
                'kategori' => $selectedCategory ?: '',
                'q' => $search,
            ],
        ]);
    }
}

