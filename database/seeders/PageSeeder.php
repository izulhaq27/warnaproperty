<?php

namespace Database\Seeders;

use App\Models\Page;
use Illuminate\Database\Seeder;

class PageSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['title' => 'Syarat & Ketentuan', 'slug' => 'syarat-ketentuan'],
            ['title' => 'Kebijakan Privasi', 'slug' => 'kebijakan-privasi'],
        ];

        foreach ($items as $item) {
            Page::updateOrCreate(
                ['slug' => $item['slug']],
                [
                    'title' => $item['title'],
                    'content' => 'Isi halaman ini akan ditulis melalui dashboard admin.',
                    'is_published' => true,
                ]
            );
        }
    }
}
