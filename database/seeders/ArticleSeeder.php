<?php

namespace Database\Seeders;

use App\Models\Article;
use App\Models\ArticleCategory;
use App\Models\User;
use Illuminate\Database\Seeder;

class ArticleSeeder extends Seeder
{
    public function run(): void
    {
        $author = User::where('role', 'admin')->firstOrFail();

        $categories = [];
        foreach (['Tips' => 'tips', 'KPR' => 'kpr', 'Properti' => 'properti'] as $name => $slug) {
            $categories[$name] = ArticleCategory::updateOrCreate(['slug' => $slug], ['name' => $name]);
        }

        // ARTIKEL CONTOH (isi singkat, ganti lewat dashboard)
        $articles = [
            [
                'category' => 'Tips',
                'title' => 'Tips Memilih Rumah Pertama untuk Keluarga',
                'slug' => 'tips-memilih-rumah-pertama-untuk-keluarga',
                'excerpt' => 'Panduan singkat memilih rumah pertama yang sesuai kebutuhan dan anggaran keluarga.',
                'published_at' => '2025-04-12 09:00:00',
            ],
            [
                'category' => 'KPR',
                'title' => 'Cara Mengajukan KPR Rumah Subsidi',
                'slug' => 'cara-mengajukan-kpr-rumah-subsidi',
                'excerpt' => 'Langkah dan dokumen yang perlu disiapkan untuk mengajukan KPR rumah subsidi.',
                'published_at' => '2025-04-08 09:00:00',
            ],
            [
                'category' => 'Properti',
                'title' => 'Perbedaan Rumah Subsidi dan Komersial',
                'slug' => 'perbedaan-rumah-subsidi-dan-komersial',
                'excerpt' => 'Kenali perbedaan harga, persyaratan, dan fasilitas antara rumah subsidi dan komersial.',
                'published_at' => '2025-04-02 09:00:00',
            ],
        ];

        foreach ($articles as $a) {
            Article::updateOrCreate(
                ['slug' => $a['slug']],
                [
                    'article_category_id' => $categories[$a['category']]->id,
                    'user_id' => $author->id,
                    'title' => $a['title'],
                    'excerpt' => $a['excerpt'],
                    'content' => $a['excerpt'] . "\n\nIsi artikel lengkap akan ditulis melalui dashboard admin.",
                    'status' => 'published',
                    'published_at' => $a['published_at'],
                    'meta_title' => $a['title'],
                    'meta_description' => $a['excerpt'],
                ]
            );
        }
    }
}
