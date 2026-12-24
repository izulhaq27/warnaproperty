<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\GalleryImage;
use App\Models\HouseType;
use App\Support\Media;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;

class GalleryImageController extends Controller
{
    public function update(Request $request, GalleryImage $galleryImage): RedirectResponse
    {
        $validated = $request->validate([
            'image' => ['required', 'image', 'mimes:jpg,jpeg,png,webp', 'max:10240'],
        ]);

        $oldPath = $galleryImage->image_path;
        $directory = $galleryImage->imageable_type === HouseType::class
            ? 'house-types/gallery'
            : 'projects/gallery';
        $newPath = Media::store($validated['image'], $directory);

        $galleryImage->update(['image_path' => $newPath]);
        Media::delete($oldPath);

        return back()->with('status', 'Foto galeri berhasil diganti.');
    }

    public function destroy(GalleryImage $galleryImage): RedirectResponse
    {
        Media::delete($galleryImage->image_path);
        $galleryImage->delete();

        return back();
    }
}
