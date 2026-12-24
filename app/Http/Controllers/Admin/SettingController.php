<?php

namespace App\Http\Controllers\Admin;

use App\Http\Controllers\Controller;
use App\Models\Setting;
use App\Support\SiteSettings;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class SettingController extends Controller
{
    public function edit(): Response
    {
        $values = Setting::allAsArray();

        $groups = [];
        foreach (SiteSettings::groups() as $groupKey => $group) {
            $fields = [];
            foreach ($group['fields'] as $field) {
                $value = $values[$field['key']] ?? null;
                $isImage = $field['type'] === 'image';

                $fields[] = [
                    'key' => $field['key'],
                    'label' => $field['label'],
                    'type' => $field['type'],
                    'hint' => $field['hint'] ?? null,
                    'value' => $isImage ? null : $value,
                    'image_url' => ($isImage && $value) ? Storage::disk('public')->url($value) : null,
                ];
            }

            $groups[] = [
                'key' => $groupKey,
                'label' => $group['label'],
                'fields' => $fields,
            ];
        }

        return Inertia::render('Admin/Settings/Edit', [
            'groups' => $groups,
            'status' => session('status'),
        ]);
    }

    public function update(Request $request): RedirectResponse
    {
        $mapsInput = $request->input('maps_url');
        if (is_string($mapsInput) && preg_match('/<iframe\b[^>]*\bsrc\s*=\s*(["\'])(.*?)\1/is', $mapsInput, $matches)) {
            $request->merge([
                'maps_url' => html_entity_decode($matches[2], ENT_QUOTES | ENT_HTML5),
            ]);
        }

        $fields = SiteSettings::fields();

        $rules = [];
        foreach ($fields as $key => $field) {
            $rules[$key] = $field['rules'];
        }

        $validated = $request->validate($rules);

        foreach ($fields as $key => $field) {
            if ($field['type'] === 'image') {
                // Gambar hanya diganti jika ada file baru yang diunggah
                if ($request->hasFile($key)) {
                    $old = Setting::get($key);
                    $path = $request->file($key)->store('settings', 'public');

                    if ($old) {
                        Storage::disk('public')->delete($old);
                    }

                    Setting::set($key, $path, $field['group']);
                }

                continue;
            }

            Setting::set($key, $validated[$key] ?? null, $field['group']);
        }

        return redirect()
            ->route('admin.settings.edit')
            ->with('status', 'Pengaturan berhasil disimpan.');
    }
}
