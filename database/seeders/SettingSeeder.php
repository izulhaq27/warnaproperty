<?php

namespace Database\Seeders;

use App\Models\Setting;
use Illuminate\Database\Seeder;

class SettingSeeder extends Seeder
{
    public function run(): void
    {
        // Format: group => [key => value]
        $settings = [
            'hero' => [
                'hero_badge' => 'Developer Real Estate',
                'hero_title' => 'Wujudkan Hunian Impian Bersama Warna Property',
                'hero_subtitle' => 'Kami hadir untuk membantu Anda memiliki rumah berkualitas dengan harga terbaik, lokasi strategis, dan proses yang mudah.',
                'hero_card_label' => 'Rumah Impian Lebih Dekat',
                'hero_card_text' => 'Mulai dari Rp 150 Jt-an',
                'hero_image' => null,
            ],
            'tentang' => [
                'company_name' => 'Warna Property Indonesia',
                'about_text' => 'Developer properti yang menghadirkan hunian subsidi dan komersil dengan mengutamakan kualitas, kenyamanan, dan aksesibilitas bagi masyarakat.',
                'company_vision' => 'Menjadi developer properti terpercaya dan pilihan utama masyarakat Indonesia.',
                'company_mission' => 'Menyediakan hunian berkualitas dengan harga terjangkau dan layanan terbaik.',
                'about_image' => null,
            ],
            'kpr' => [
                'kpr_title' => 'Proses Mudah Milik Rumah Impian',
                'kpr_text' => 'Kami siap membantu Anda dalam pengurusan KPR dan rumah subsidi hingga selesai.',
            ],
            'cta' => [
                'cta_title' => 'Wujudkan Hunian Impian Anda',
                'cta_text' => 'Hubungi tim kami untuk informasi lebih lanjut mengenai properti, harga, dan cara pemesanan.',
                'cta_image' => null,
            ],
            'kontak' => [
                // DATA CONTOH: ganti dengan data asli perusahaan.
                'whatsapp_number' => '6281234567890',
                'email' => 'info@warnaproperty.test',
                'phone' => '0353-000000',
                'address' => 'Bojonegoro, Jawa Timur',
                'maps_url' => null,
            ],
            'footer' => [
                'logo' => null,
                'footer_tagline' => 'Rumah Berkualitas untuk Masa Depan yang Lebih Baik',
                'copyright' => '© 2025 Warna Property Indonesia. All rights reserved.',
            ],
        ];

        foreach ($settings as $group => $items) {
            foreach ($items as $key => $value) {
                Setting::updateOrCreate(
                    ['key' => $key],
                    ['value' => $value, 'group' => $group]
                );
            }
        }
    }
}
