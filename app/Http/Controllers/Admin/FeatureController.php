<?php

namespace App\Http\Controllers\Admin;

use App\Models\Feature;
use App\Support\IconOptions;
use Illuminate\Validation\Rule;

class FeatureController extends ContentListController
{
    protected function modelClass(): string
    {
        return Feature::class;
    }

    protected function title(): string
    {
        return 'Keunggulan';
    }

    protected function description(): ?string
    {
        return 'Kartu keunggulan yang tampil di bawah hero pada beranda. Urutan di sini = urutan di website.';
    }

    protected function routeBase(): string
    {
        return 'admin.features';
    }

    protected function fields(): array
    {
        return [
            ['key' => 'title', 'label' => 'Judul', 'type' => 'text', 'rules' => ['required', 'string', 'max:100']],
            ['key' => 'description', 'label' => 'Deskripsi', 'type' => 'textarea', 'rules' => ['required', 'string', 'max:200']],
            ['key' => 'icon', 'label' => 'Ikon', 'type' => 'select', 'options' => IconOptions::options(), 'rules' => ['required', Rule::in(IconOptions::keys())]],
            ['key' => 'is_active', 'label' => 'Tampilkan di website', 'type' => 'checkbox', 'rules' => ['boolean']],
        ];
    }
}
