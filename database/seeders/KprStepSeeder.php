<?php

namespace Database\Seeders;

use App\Models\KprStep;
use Illuminate\Database\Seeder;

class KprStepSeeder extends Seeder
{
    public function run(): void
    {
        $items = [
            ['title' => 'Konsultasi', 'description' => 'Diskusikan kebutuhan dan pilih rumah yang sesuai.', 'icon' => 'messages-square'],
            ['title' => 'Persyaratan', 'description' => 'Siapkan dokumen yang dibutuhkan.', 'icon' => 'file-text'],
            ['title' => 'Pengajuan KPR', 'description' => 'Kami bantu proses pengajuan ke bank.', 'icon' => 'landmark'],
            ['title' => 'Akad & Serah Terima', 'description' => 'Tanda tangan akad dan terima kunci rumah.', 'icon' => 'key-round'],
        ];

        foreach ($items as $i => $item) {
            KprStep::updateOrCreate(
                ['title' => $item['title']],
                $item + ['sort_order' => $i + 1]
            );
        }
    }
}
