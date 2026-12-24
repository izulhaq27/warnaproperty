<?php

namespace App\Support;

/**
 * Definisi semua pengaturan situs yang bisa diedit dari dashboard.
 * Satu-satunya tempat yang perlu diubah untuk menambah/mengubah kolom pengaturan.
 * Key harus sama dengan key di tabel `settings` (lihat SettingSeeder).
 */
class SiteSettings
{
    private const IMAGE_RULES = ['nullable', 'image', 'mimes:jpg,jpeg,png,webp', 'max:2048'];

    public static function groups(): array
    {
        return [
            'hero' => [
                'label' => 'Beranda (Hero)',
                'fields' => [
                    ['key' => 'hero_badge', 'label' => 'Label kecil di atas judul', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:100']],
                    ['key' => 'hero_title', 'label' => 'Judul utama', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:200']],
                    ['key' => 'hero_subtitle', 'label' => 'Deskripsi singkat', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                    ['key' => 'hero_card_label', 'label' => 'Teks kecil pada kartu harga', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:100']],
                    ['key' => 'hero_card_text', 'label' => 'Teks utama pada kartu harga', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:100']],
                    ['key' => 'hero_image', 'label' => 'Gambar hero', 'type' => 'image', 'hint' => 'JPG/PNG/WEBP, maksimal 2 MB.', 'rules' => self::IMAGE_RULES],
                ],
            ],
            'tentang' => [
                'label' => 'Tentang Kami',
                'fields' => [
                    ['key' => 'company_name', 'label' => 'Nama perusahaan', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:150']],
                    ['key' => 'about_text', 'label' => 'Deskripsi perusahaan', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:1000']],
                    ['key' => 'company_vision', 'label' => 'Visi', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                    ['key' => 'company_mission', 'label' => 'Misi', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                    ['key' => 'about_image', 'label' => 'Gambar Tentang Kami', 'type' => 'image', 'hint' => 'JPG/PNG/WEBP, maksimal 2 MB.', 'rules' => self::IMAGE_RULES],
                ],
            ],
            'kpr' => [
                'label' => 'KPR & Subsidi',
                'fields' => [
                    ['key' => 'kpr_title', 'label' => 'Judul bagian KPR', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:200']],
                    ['key' => 'kpr_text', 'label' => 'Deskripsi bagian KPR', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                ],
            ],
            'cta' => [
                'label' => 'Ajakan Konsultasi',
                'fields' => [
                    ['key' => 'cta_title', 'label' => 'Judul', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:200']],
                    ['key' => 'cta_text', 'label' => 'Deskripsi', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                    ['key' => 'cta_image', 'label' => 'Gambar', 'type' => 'image', 'hint' => 'JPG/PNG/WEBP, maksimal 2 MB.', 'rules' => self::IMAGE_RULES],
                ],
            ],
            'kontak' => [
                'label' => 'Kontak',
                'fields' => [
                    ['key' => 'whatsapp_number', 'label' => 'Nomor WhatsApp', 'type' => 'text', 'hint' => 'Format internasional tanpa + atau spasi, contoh: 6281234567890', 'rules' => ['nullable', 'regex:/^[0-9]{8,15}$/']],
                    ['key' => 'email', 'label' => 'Email', 'type' => 'email', 'rules' => ['nullable', 'email', 'max:150']],
                    ['key' => 'phone', 'label' => 'Telepon', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:30']],
                    ['key' => 'address', 'label' => 'Alamat kantor', 'type' => 'textarea', 'rules' => ['nullable', 'string', 'max:500']],
                    [
                        'key' => 'maps_url',
                        'label' => 'Embed Google Maps',
                        'type' => 'textarea',
                        'hint' => 'Tempel kode iframe dari Google Maps > Bagikan > Sematkan peta. Link pendek maps.app.goo.gl tidak bisa digunakan untuk menampilkan peta.',
                        'rules' => [
                            'nullable',
                            'string',
                            'max:2000',
                            'url',
                            function ($attribute, $value, $fail) {
                                if ($value === null || $value === '') {
                                    return;
                                }

                                $parts = parse_url($value);
                                $host = strtolower($parts['host'] ?? '');
                                $path = $parts['path'] ?? '';

                                if (
                                    ($parts['scheme'] ?? '') !== 'https'
                                    || !in_array($host, ['google.com', 'www.google.com'], true)
                                    || !preg_match('#^/maps/embed(?:/|$)#', $path)
                                ) {
                                    $fail('Gunakan kode iframe dari fitur Sematkan peta Google Maps.');
                                }
                            },
                        ],
                    ],
                ],
            ],
            'footer' => [
                'label' => 'Logo & Footer',
                'fields' => [
                    ['key' => 'logo', 'label' => 'Logo', 'type' => 'image', 'hint' => 'JPG/PNG/WEBP, maksimal 2 MB.', 'rules' => self::IMAGE_RULES],
                    ['key' => 'footer_tagline', 'label' => 'Tagline footer', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:200']],
                    ['key' => 'copyright', 'label' => 'Teks hak cipta', 'type' => 'text', 'rules' => ['nullable', 'string', 'max:200']],
                ],
            ],
        ];
    }

    /** Daftar datar: key => definisi field + group */
    public static function fields(): array
    {
        $flat = [];

        foreach (self::groups() as $groupKey => $group) {
            foreach ($group['fields'] as $field) {
                $flat[$field['key']] = $field + ['group' => $groupKey];
            }
        }

        return $flat;
    }
}
