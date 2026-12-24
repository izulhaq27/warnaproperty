<?php

namespace App\Support;

/**
 * Daftar ikon yang bisa dipilih admin. Nilai (key) dipakai halaman publik untuk
 * memetakan ke komponen ikon, jadi hanya key di sini yang boleh disimpan di database.
 */
class IconOptions
{
    public static function all(): array
    {
        return [
            'badge-check' => 'Lencana (terpercaya)',
            'wallet' => 'Dompet (harga)',
            'map-pin' => 'Pin lokasi',
            'headset' => 'Headset (layanan)',
            'home' => 'Rumah',
            'building-2' => 'Gedung',
            'trees' => 'Pohon (lingkungan)',
            'shield-check' => 'Perisai (keamanan)',
            'users' => 'Keluarga / pengguna',
            'star' => 'Bintang',
            'clock' => 'Jam (waktu)',
            'credit-card' => 'Kartu (pembayaran)',
            'messages-square' => 'Percakapan (konsultasi)',
            'file-text' => 'Dokumen',
            'landmark' => 'Bank',
            'key-round' => 'Kunci',
        ];
    }

    public static function keys(): array
    {
        return array_keys(self::all());
    }

    /** Format untuk dropdown di React: [['value' => ..., 'label' => ...], ...] */
    public static function options(): array
    {
        $options = [];

        foreach (self::all() as $value => $label) {
            $options[] = ['value' => $value, 'label' => $label];
        }

        return $options;
    }
}
