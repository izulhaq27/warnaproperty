<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Project;
use App\Support\Media;
use App\Support\Slug;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Arr;
use Illuminate\Validation\Rule;
use Inertia\Inertia;
use Inertia\Response;

class ProjectController extends Controller
{
    public function index(Request $request): Response
    {
        $search = trim((string) $request->query('q', ''));

        $projects = Project::query()
            ->withCount('houseTypes')
            ->when($search !== '', fn ($query) => $query->where('name', 'like', "%{$search}%"))
            ->orderBy('sort_order')
            ->orderBy('name')
            ->paginate(10)
            ->withQueryString()
            ->through(fn (Project $project) => [
                'id' => $project->id,
                'name' => $project->name,
                'location' => $project->location,
                'status' => $project->status,
                'is_featured' => $project->is_featured,
                'is_published' => $project->is_published,
                'thumbnail_url' => Media::url($project->thumbnail),
                'house_types_count' => $project->house_types_count,
            ]);

        return Inertia::render('Admin/Projects/Index', [
            'projects' => $projects,
            'filters' => ['q' => $search],
            'status' => session('status'),
        ]);
    }

    public function create(): Response
    {
        return Inertia::render('Admin/Projects/Form', [
            'project' => null,
            'status' => session('status'),
        ]);
    }

    public function store(Request $request): RedirectResponse
    {
        $data = $this->validated($request);

        $data['slug'] = $data['slug'] ?? Slug::unique(Project::class, $data['name']);
        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_published'] = $request->boolean('is_published');
        $data['thumbnail'] = $request->hasFile('thumbnail')
            ? Media::store($request->file('thumbnail'), 'projects')
            : null;

        $project = Project::create(Arr::except($data, ['gallery']));

        Media::attachGallery($project, $request->file('gallery', []), 'projects/gallery');

        return redirect()
            ->route('admin.projects.edit', $project)
            ->with('status', 'Proyek berhasil dibuat. Sekarang Anda bisa menambahkan tipe rumah.');
    }

    public function edit(Project $project): Response
    {
        $project->load(['galleryImages', 'houseTypes']);

        return Inertia::render('Admin/Projects/Form', [
            'project' => [
                'id' => $project->id,
                'name' => $project->name,
                'slug' => $project->slug,
                'location' => $project->location,
                'description' => $project->description,
                'status' => $project->status,
                'is_featured' => $project->is_featured,
                'is_published' => $project->is_published,
                'maps_url' => $project->maps_url,
                'sort_order' => $project->sort_order,
                'thumbnail_url' => Media::url($project->thumbnail),
                'gallery' => $project->galleryImages->map(fn ($image) => [
                    'id' => $image->id,
                    'url' => Media::url($image->image_path),
                ])->values(),
                'house_types' => $project->houseTypes->map(fn ($type) => [
                    'id' => $type->id,
                    'name' => $type->name,
                    'price' => $type->price,
                    'category' => $type->category,
                ])->values(),
            ],
            'status' => session('status'),
        ]);
    }

    public function update(Request $request, Project $project): RedirectResponse
    {
        $data = $this->validated($request, $project);

        $data['slug'] = $data['slug'] ?? $project->slug;
        $data['sort_order'] = $data['sort_order'] ?? 0;
        $data['is_featured'] = $request->boolean('is_featured');
        $data['is_published'] = $request->boolean('is_published');

        if ($request->hasFile('thumbnail')) {
            Media::delete($project->thumbnail);
            $data['thumbnail'] = Media::store($request->file('thumbnail'), 'projects');
        } else {
            unset($data['thumbnail']);
        }

        $project->update(Arr::except($data, ['gallery']));

        Media::attachGallery($project, $request->file('gallery', []), 'projects/gallery');

        return redirect()
            ->route('admin.projects.edit', $project)
            ->with('status', 'Perubahan proyek disimpan.');
    }

    public function destroy(Project $project): RedirectResponse
    {
        // Tipe rumah ikut terhapus di database (cascade); file gambarnya kita hapus manual.
        foreach ($project->houseTypes as $type) {
            Media::deleteGallery($type);
            Media::delete($type->thumbnail);
        }

        Media::deleteGallery($project);
        Media::delete($project->thumbnail);

        $project->delete();

        return redirect()
            ->route('admin.projects.index')
            ->with('status', 'Proyek berhasil dihapus.');
    }

    private function validated(Request $request, ?Project $project = null): array
    {
        return $request->validate([
            'name' => ['required', 'string', 'max:150'],
            'slug' => ['nullable', 'string', 'max:160', 'alpha_dash', Rule::unique('projects', 'slug')->ignore($project?->id)],
            'location' => ['required', 'string', 'max:200'],
            'description' => ['nullable', 'string', 'max:5000'],
            'status' => ['required', Rule::in(['aktif', 'coming_soon', 'sold_out'])],
            'maps_url' => ['nullable', 'url', 'max:500'],
            'sort_order' => ['nullable', 'integer', 'min:0', 'max:65535'],
            'thumbnail' => ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'],
            'gallery' => ['nullable', 'array', 'max:10'],
            'gallery.*' => ['image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
        ]);
    }
}
