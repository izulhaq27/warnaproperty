<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\HouseType;
use App\Models\Project;
use App\Support\Media;
use App\Support\Slug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class HouseTypeController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('q', ''));
        $projectId = $request->query('project_id');

        $houseTypes = HouseType::query()
            ->with('project:id,name')
            ->when($search !== '', fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->when($projectId, fn ($query) => $query->where('project_id', $projectId))
            ->orderBy('project_id')
            ->orderBy('price')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (HouseType $type) => [
                'id' => $type->id,
                'name' => $type->name,
                'project' => $type->project?->name,
                'building_area' => $type->building_area,
                'land_area' => $type->land_area,
                'bedrooms' => $type->bedrooms,
                'bathrooms' => $type->bathrooms,
                'price' => $type->price,
                'category' => $type->category,
                'is_published' => $type->is_published,
                'thumbnail_url' => Media::url($type->thumbnail),
            ]);

        return Inertia::render('Admin/HouseTypes/Index', [
            'houseTypes' => $houseTypes,
            'projects' => Project::orderBy('name')->get(['id', 'name']),
            'filters' => ['q' => $search, 'project_id' => $projectId],
            'status' => session('status'),
        ]);
    }

    public function create(Request $request): Response
    {
        return Inertia::render('Admin/HouseTypes/Form', [
            'houseType' => null,
            'projects' => Project::orderBy('name')->get(['id', 'name']),
            'defaultProjectId' => $request->query('project_id'),
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $project = Project::findOrFail($data['project_id']);

        $data['slug'] = $data['slug'] ?? Slug::unique(HouseType::class, $project->slug . ' ' . $data['name']);
        $data['is_published'] = $request->boolean('is_published');
        $data['thumbnail'] = $request->hasFile('thumbnail')
            ? Media::store($request->file('thumbnail'), 'house-types')
            : null;

        $houseType = HouseType::create(Arr::except($data, ['gallery']));

        Media::attachGallery($houseType, $request->file('gallery', []), 'house-types/gallery');

        return redirect()
            ->route('admin.house-types.index', ['project_id' => $houseType->project_id])
            ->with('status', 'Tipe rumah berhasil dibuat.');
    }

    public function edit(HouseType $houseType): Response
    {
        $houseType->load('galleryImages');

        return Inertia::render('Admin/HouseTypes/Form', [
            'houseType' => [
                'id' => $houseType->id,
                'project_id' => $houseType->project_id,
                'name' => $houseType->name,
                'slug' => $houseType->slug,
                'building_area' => $houseType->building_area,
                'land_area' => $houseType->land_area,
                'bedrooms' => $houseType->bedrooms,
                'bathrooms' => $houseType->bathrooms,
                'price' => $houseType->price,
                'category' => $houseType->category,
                'description' => $houseType->description,
                'is_published' => $houseType->is_published,
                'thumbnail_url' => Media::url($houseType->thumbnail),
                'gallery' => $houseType->galleryImages->map(fn ($image) => [
                    'id' => $image->id,
                    'url' => Media::url($image->image_path),
                ])->values(),
            ],
            'projects' => Project::orderBy('name')->get(['id', 'name']),
            'defaultProjectId' => null,
            'status' => session('status'),
        ]);
    }

    public function update(Request $request, HouseType $houseType): RedirectResponse
    {
        $data = $this->validated($request, $houseType);

        $data['slug'] = $data['slug'] ?? $houseType->slug;
        $data['is_published'] = $request->boolean('is_published');

        if ($request->hasFile('thumbnail')) {
            Media::delete($houseType->thumbnail);
            $data['thumbnail'] = Media::store($request->file('thumbnail'), 'house-types');
        } else {
            unset($data['thumbnail']);
        }

        $houseType->update(Arr::except($data, ['gallery']));

        Media::attachGallery($houseType, $request->file('gallery', []), 'house-types/gallery');

        return redirect()
            ->route('admin.house-types.edit', $houseType)
            ->with('status', 'Perubahan tipe rumah disimpan.');
    }

    public function destroy(HouseType $houseType): RedirectResponse
    {
        Media::deleteGallery($houseType);
        Media::delete($houseType->thumbnail);

        $houseType->delete();

        return redirect()
            ->route('admin.house-types.index')
            ->with('status', 'Tipe rumah berhasil dihapus.');
    }

    private function validated(Request $request, ?HouseType $houseType = null): array
    {
        return $request->validate([
            'project_id' => ['required', 'integer', 'exists:projects,id'],
            'name' => ['required', 'string', 'max:100'],
            'slug' => ['nullable', 'string', 'max:160', 'alpha_dash', Rule::unique('house_types', 'slug')->ignore($houseType?->id)],
            'building_area' => ['required', 'integer', 'min:1', 'max:9999'],
            'land_area' => ['required', 'integer', 'min:1', 'max:9999'],
            'bedrooms' => ['required', 'integer', 'min:0', 'max:20'],
            'bathrooms' => ['required', 'integer', 'min:0', 'max:20'],
            'price' => ['required', 'integer', 'min:0', 'max:99999999999'],
            'category' => ['required', Rule::in(['subsidi', 'komersial'])],
            'description' => ['nullable', 'string', 'max:5000'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'gallery' => ['nullable', 'array', 'max:10'],
            'gallery.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
        ]);
    }
}
