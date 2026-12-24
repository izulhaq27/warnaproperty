<?php

namespace Database\Seeders;

use App\Models\ContactMessage;
use App\Models\HouseType;
use App\Models\Project;
use Illuminate\Database\Seeder;

/**
 * Pesan CONTOH untuk mencoba kotak masuk admin.
 * Tidak dipanggil dari DatabaseSeeder; jalankan manual:
 *   php artisan db:seed --class=ContactMessageSeeder
 */
class ContactMessageSeeder extends Seeder
{
    public function run(): void
    {
        $griya = Project::where('slug', 'warna-griya-sukosewu')->first();
        $putri = Project::where('slug', 'warna-putri-kedaton')->first();
        $type3060 = HouseType::where('slug', 'warna-griya-sukosewu-tipe-30-60')->first();

        $samples = [
            [
                'name' => 'Budi Santoso',
                'phone' => '081234567801',
                'email' => 'budi@example.com',
                'subject' => 'Tanya KPR rumah subsidi',
                'message' => "Selamat siang, saya ingin bertanya syarat KPR rumah subsidi untuk Tipe 30/60. Apakah penghasilan Rp 4 juta per bulan memenuhi syarat? Terima kasih.",
                'project_id' => $griya?->id,
                'house_type_id' => $type3060?->id,
                'status' => 'baru',
            ],
            [
                'name' => 'Siti Aminah',
                'phone' => '+62 812-3456-7802',
                'email' => null,
                'subject' => 'Jadwal survei lokasi',
                'message' => "Halo, apakah bisa survei lokasi Warna Putri Kedaton hari Sabtu? Kami berdua dengan suami.",
                'project_id' => $putri?->id,
                'house_type_id' => null,
                'status' => 'baru',
            ],
            [
                'name' => 'Agus Prasetyo',
                'phone' => '081234567803',
                'email' => 'agus@example.com',
                'subject' => 'Harga dan cara pembayaran',
                'message' => "Mohon info daftar harga terbaru dan skema pembayaran (cash bertahap atau KPR).",
                'project_id' => null,
                'house_type_id' => null,
                'status' => 'dibaca',
            ],
            [
                'name' => 'Rina Wulandari',
                'phone' => '081234567804',
                'email' => null,
                'subject' => 'Booking unit',
                'message' => "Saya tertarik booking unit Tipe 45/90. Bagaimana prosedurnya?",
                'project_id' => $putri?->id,
                'house_type_id' => null,
                'status' => 'ditindaklanjuti',
            ],
        ];

        foreach ($samples as $sample) {
            ContactMessage::updateOrCreate(
                ['phone' => $sample['phone'], 'subject' => $sample['subject']],
                $sample
            );
        }
    }
}
