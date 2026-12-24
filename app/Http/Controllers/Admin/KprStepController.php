<?php

namespace App\Http\Controllers\Admin;

use App\Models\KprStep;
use App\Support\IconOptions;
use Illuminate\Validation\Rule;

class KprStepController extends ContentListController
{
    protected function modelClass(): string
    {
        return KprStep::class;
    }

    protected function title(): string
    {
        return 'Langkah KPR';
    }

    protected function description(): ?string
    {
        return 'Langkah-langkah proses KPR pada beranda dan halaman KPR & Subsidi. Nomor langkah mengikuti urutan.';
    }

    protected function routeBase(): string
    {
        return 'admin.kpr-steps';
    }

    protected function fields(): array
    {
        return [
            ['key' => 'title', 'label' => 'Judul langkah', 'type' => 'text', 'rules' => ['required', 'string', 'max:100']],
            ['key' => 'description', 'label' => 'Deskripsi', 'type' => 'textarea', 'rules' => ['required', 'string', 'max:200']],
            ['key' => 'icon', 'label' => 'Ikon', 'type' => 'select', 'options' => IconOptions::options(), 'rules' => ['required', Rule::in(IconOptions::keys())]],
        ];
    }
}
