<?php

namespace App\Support;

use Illuminate\Support\Str;

class Slug
{
    /**
     * Buat slug unik untuk sebuah model. Jika sudah dipakai, ditambah -2, -3, dst.
     *
     * @param  class-string  $modelClass
     */
    public static function unique(string $modelClass, string $text, ?int $ignoreId = null): string
    {
        $base = Str::slug($text) ?: 'item';
        $slug = $base;
        $i = 2;

        while (
            $modelClass::where('slug', $slug)
                ->when($ignoreId, fn ($query) => $query->where('id', '!=', $ignoreId))
                ->exists()
        ) {
            $slug = $base . '-' . $i;
            $i++;
        }

        return $slug;
    }
}
