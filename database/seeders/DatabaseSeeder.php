<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    public function run(): void
    {
        $this->call([
            UserSeeder::class,          // harus pertama (dipakai ArticleSeeder)
            SettingSeeder::class,
            ProjectSeeder::class,       // sekaligus membuat house_types
            ArticleSeeder::class,       // sekaligus membuat article_categories
            FeatureSeeder::class,
            CompanyStatSeeder::class,
            KprStepSeeder::class,
            FaqSeeder::class,
            PageSeeder::class,
            SocialLinkSeeder::class,
        ]);
    }
}
