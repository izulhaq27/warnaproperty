<?php

namespace Database\Seeders;

use App\Models\SocialLink;
use Illuminate\Database\Seeder;

class SocialLinkSeeder extends Seeder
{
    public function run(): void
    {
        // URL CONTOH ('#'): ganti dengan akun asli lewat dashboard.
        $items = [
            ['platform' => 'Instagram', 'icon' => 'instagram'],
            ['platform' => 'Facebook', 'icon' => 'facebook'],
            ['platform' => 'YouTube', 'icon' => 'youtube'],
            ['platform' => 'TikTok', 'icon' => 'music-2'],
        ];

        foreach ($items as $i => $item) {
            SocialLink::updateOrCreate(
                ['platform' => $item['platform']],
                $item + ['url' => '#', 'sort_order' => $i + 1, 'is_active' => true]
            );
        }
    }
}
