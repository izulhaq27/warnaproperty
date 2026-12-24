<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run(): void
    {
        // FAQ CONTOH: ganti lewat dashboard.
        $items = [
            ['question' => 'Apa perbedaan rumah subsidi dan komersil?', 'answer' => 'Rumah subsidi memiliki harga dan cicilan yang dibantu pemerintah dengan syarat tertentu, sedangkan rumah komersil tidak memiliki batasan tersebut.'],
            ['question' => 'Apakah pengurusan KPR dibantu?', 'answer' => 'Ya, tim kami membantu proses pengajuan KPR hingga akad dan serah terima.'],
            ['question' => 'Bagaimana cara memesan rumah?', 'answer' => 'Hubungi tim kami melalui WhatsApp atau form kontak untuk konsultasi dan informasi pemesanan.'],
        ];

        foreach ($items as $i => $item) {
            Faq::updateOrCreate(
                ['question' => $item['question']],
                $item + ['sort_order' => $i + 1, 'is_active' => true]
            );
        }
    }
}
