<?php

namespace Database\Seeders;

use App\Models\Feature;
use Illuminate\Database\Seeder;

class FeatureSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['title' => 'Developer Terpercaya', 'description' => 'Berpengalaman dalam mengembangkan hunian berkualitas.', 'icon' => 'badge-check'],
            ['title' => 'Harga Terjangkau', 'description' => 'Pilihan rumah subsidi dan komersil dengan harga terbaik.', 'icon' => 'wallet'],
            ['title' => 'Lokasi Strategis', 'description' => 'Dekat dengan fasilitas umum dan akses transportasi.', 'icon' => 'map-pin'],
            ['title' => 'Proses KPR Dibantu', 'description' => 'Tim profesional siap membantu pengurusan KPR Anda.', 'icon' => 'headset'],
        ];

        foreach ($items as $i => $item) {
            Feature::updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i + 1, 'is_active' => true]
            );
        }
    }
}
