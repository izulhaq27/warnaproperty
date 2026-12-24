<?php

namespace App\Support;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\Storage;

/**
 * Helper penyimpanan gambar di disk "public" (storage/app/public).
 */
class Media
{
    public static function store(UploadedFile $file, string $directory): string
    {
        return $file->store($directory, 'public');
    }

    public static function delete(?string $path): void
    {
        if ($path) {
            Storage::disk('public')->delete($path);
        }
    }

    public static function url(?string $path): ?string
    {
        return $path ? Storage::disk('public')->url($path) : null;
    }

    /**
     * Simpan beberapa gambar galeri untuk sebuah model (Project / HouseType).
     *
     * @param  UploadedFile[]  $files
     */
    public static function attachGallery(Model $owner, array $files, string $directory): void
    {
        // reorder() menghapus orderBy bawaan relasi supaya max() tidak error di MySQL
        $next = (int) $owner->galleryImages()->reorder()->max('sort_order');

        foreach ($files as $file) {
            $next++;

            $owner->galleryImages()->create([
                'image_path' => self::store($file, $directory),
                'sort_order' => $next,
            ]);
        }
    }

    /** Hapus semua gambar galeri (file + record) milik sebuah model. */
    public static function deleteGallery(Model $owner): void
    {
        foreach ($owner->galleryImages()->get() as $image) {
            self::delete($image->image_path);
            $image->delete();
        }
    }
}
