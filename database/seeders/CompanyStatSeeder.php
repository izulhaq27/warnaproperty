<?php

namespace Database\Seeders;

use App\Models\CompanyStat;
use Illuminate\Database\Seeder;

class CompanyStatSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['label' => 'Proyek Terbangun', 'value' => '7+'],
            ['label' => 'Tahun Pengalaman', 'value' => '5+'],
            ['label' => 'Keluarga Telah Menempati', 'value' => '1.000+'],
        ];

        foreach ($items as $i => $item) {
            CompanyStat::updateOrCreate(
                ['label' => $item['label']],
                $item + ['sort_order' => $i + 1]
            );
        }
    }
}
