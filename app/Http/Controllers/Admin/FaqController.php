<?php

namespace App\Http\Controllers\Admin;

use App\Models\Faq;

class FaqController extends ContentListController
{
    protected function modelClass(): string
    {
        return Faq::class;
    }

    protected function title(): string
    {
        return 'FAQ';
    }

    protected function description(): ?string
    {
        return 'Pertanyaan yang sering diajukan calon pembeli. Urutan di sini = urutan di website.';
    }

    protected function routeBase(): string
    {
        return 'admin.faqs';
    }

    protected function fields(): array
    {
        return [
            ['key' => 'question', 'label' => 'Pertanyaan', 'type' => 'text', 'rules' => ['required', 'string', 'max:255']],
            ['key' => 'answer', 'label' => 'Jawaban', 'type' => 'textarea', 'rules' => ['required', 'string', 'max:2000']],
            ['key' => 'is_active', 'label' => 'Tampilkan di website', 'type' => 'checkbox', 'rules' => ['boolean']],
        ];
    }
}
