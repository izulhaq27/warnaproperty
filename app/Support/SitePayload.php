<?php

namespace App\Support;

use App\Models\Faq;
use App\Models\Page;
use App\Models\Setting;
use App\Models\SocialLink;

/**
 * Data yang dibutuhkan layout halaman publik (navbar & footer) di setiap halaman:
 * pengaturan situs, media sosial, halaman statis, dan penanda apakah FAQ ada.
 */
class SitePayload
{
    public static function make(): array
    {
        $settings = Setting::allAsArray();
        $heroDefaults = [
            'hero_badge' => 'Developer Real Estate',
            'hero_title' => 'Wujudkan Hunian Impian Bersama Warna Property',
            'hero_subtitle' => 'Kami hadir untuk membantu Anda memiliki rumah berkualitas dengan harga terbaik, lokasi strategis, dan proses yang mudah.',
        ];

        foreach ($heroDefaults as $key => $default) {
            if (!isset($settings[$key]) || trim((string) $settings[$key]) === '') {
                $settings[$key] = $default;
            }
        }

        // Ubah path gambar menjadi URL yang bisa dipakai <img>
        foreach (['hero_image', 'about_image', 'cta_image', 'logo'] as $key) {
            $settings[$key] = Media::url($settings[$key] ?? null);
        }

        return [
            'settings' => $settings,
            // Tautan contoh "#" disembunyikan sampai admin mengisi alamat akun asli
            'socialLinks' => SocialLink::where('is_active', true)
                ->where('url', '!=', '#')
                ->orderBy('sort_order')
                ->orderBy('id')
                ->get(['platform', 'url', 'icon']),
            'pages' => Page::where('is_published', true)->orderBy('title')->get(['title', 'slug']),
            'hasFaq' => Faq::where('is_active', true)->exists(),
        ];
    }
}
