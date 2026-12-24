<?php

namespace App\Http\Controllers\Admin;

use App\Models\SocialLink;
use Illuminate\Validation\Rule;

class SocialLinkController extends ContentListController
{
    /** Nama platform => key ikon yang dipakai halaman publik */
    private const PLATFORMS = [
        'Instagram' => 'instagram',
        'Facebook' => 'facebook',
        'YouTube' => 'youtube',
        'TikTok' => 'music-2',
        'LinkedIn' => 'linkedin',
        'X (Twitter)' => 'twitter',
    ];

    protected function modelClass(): string
    {
        return SocialLink::class;
    }

    protected function title(): string
    {
        return 'Media Sosial';
    }

    protected function description(): ?string
    {
        return 'Ikon "Ikuti Kami" di footer. Ganti tautan contoh (#) dengan alamat akun asli.';
    }

    protected function routeBase(): string
    {
        return 'admin.social-links';
    }

    protected function fields(): array
    {
        $options = [];
        foreach (array_keys(self::PLATFORMS) as $platform) {
            $options[] = ['value' => $platform, 'label' => $platform];
        }

        return [
            ['key' => 'platform', 'label' => 'Platform', 'type' => 'select', 'options' => $options, 'rules' => ['required', Rule::in(array_keys(self::PLATFORMS))]],
            ['key' => 'url', 'label' => 'Link akun', 'type' => 'text', 'hint' => 'Contoh: https://instagram.com/warnaproperty', 'rules' => ['required', 'url', 'max:255']],
            ['key' => 'is_active', 'label' => 'Tampilkan di website', 'type' => 'checkbox', 'rules' => ['boolean']],
        ];
    }

    protected function prepare(array $data): array
    {
        // Kolom icon dilengkapi otomatis dari platform yang dipilih
        $data['icon'] = self::PLATFORMS[$data['platform']];

        return $data;
    }
}
