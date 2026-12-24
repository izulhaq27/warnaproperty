<?php

namespace Database\Seeders;

use App\Models\HouseType;
use App\Models\Project;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ProjectSeeder extends Seeder
{
    public function run(): void
    {
        // DATA CONTOH berdasarkan desain UI. Harga, luas, dan deskripsi bisa diubah lewat dashboard.
        $projects = [
            [
                'name' => 'Warna Griya Sukosewu',
                'slug' => 'warna-griya-sukosewu',
                'location' => 'Sukosewu, Bojonegoro',
                'description' => 'Hunian subsidi dengan lokasi strategis di Sukosewu, Bojonegoro, dekat fasilitas umum dan akses transportasi.',
                'status' => 'aktif',
                'is_featured' => true,
                'sort_order' => 1,
                'types' => [
                    ['name' => 'Tipe 30/60', 'building_area' => 30, 'land_area' => 60, 'bedrooms' => 2, 'bathrooms' => 1, 'price' => 150000000, 'category' => 'subsidi'],
                    ['name' => 'Tipe 36/72', 'building_area' => 36, 'land_area' => 72, 'bedrooms' => 2, 'bathrooms' => 1, 'price' => 175000000, 'category' => 'subsidi'],
                ],
            ],
            [
                'name' => 'Warna Putri Kedaton',
                'slug' => 'warna-putri-kedaton',
                'location' => 'Bojonegoro Kota',
                'description' => 'Hunian komersil di kawasan Bojonegoro Kota dengan desain modern dan lingkungan nyaman.',
                'status' => 'aktif',
                'is_featured' => true,
                'sort_order' => 2,
                'types' => [
                    ['name' => 'Tipe 36/72', 'building_area' => 36, 'land_area' => 72, 'bedrooms' => 2, 'bathrooms' => 1, 'price' => 200000000, 'category' => 'komersial'],
                    ['name' => 'Tipe 45/90', 'building_area' => 45, 'land_area' => 90, 'bedrooms' => 3, 'bathrooms' => 2, 'price' => 250000000, 'category' => 'komersial'],
                    ['name' => 'Tipe 60/120', 'building_area' => 60, 'land_area' => 120, 'bedrooms' => 3, 'bathrooms' => 2, 'price' => 250000000, 'category' => 'komersial'],
                ],
            ],
        ];

        foreach ($projects as $data) {
            $types = $data['types'];
            unset($data['types']);

            $project = Project::updateOrCreate(
                ['slug' => $data['slug']],
                $data + ['is_published' => true]
            );

            foreach ($types as $type) {
                $slug = Str::slug($project->slug . ' ' . $type['name']);

                HouseType::updateOrCreate(
                    ['slug' => $slug],
                    $type + [
                        'project_id' => $project->id,
                        'is_published' => true,
                    ]
                );
            }
        }
    }
}
