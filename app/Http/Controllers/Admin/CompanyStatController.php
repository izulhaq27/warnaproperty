<?php

namespace App\Http\Controllers\Admin;

use App\Models\CompanyStat;

class CompanyStatController extends ContentListController
{
    protected function modelClass(): string
    {
        return CompanyStat::class;
    }

    protected function title(): string
    {
        return 'Statistik Perusahaan';
    }

    protected function description(): ?string
    {
        return 'Angka ringkas pada bagian Tentang Kami, mis. "7+ Proyek Terbangun".';
    }

    protected function routeBase(): string
    {
        return 'admin.stats';
    }

    protected function fields(): array
    {
        return [
            ['key' => 'value', 'label' => 'Angka', 'type' => 'text', 'hint' => 'Tulis apa adanya, mis. 7+ atau 1.000+', 'rules' => ['required', 'string', 'max:20']],
            ['key' => 'label', 'label' => 'Keterangan', 'type' => 'text', 'rules' => ['required', 'string', 'max:100']],
        ];
    }
}
