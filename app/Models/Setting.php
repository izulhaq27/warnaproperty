<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Setting extends Model
{
    use HasFactory;

    protected $fillable = ['key', 'value', 'group'];

    public static function get(string $key, mixed $default = null): mixed
    {
        $value = static::where('key', $key)->value('value');

        return $value ?? $default;
    }

    public static function set(string $key, ?string $value, string $group = 'umum'): void
    {
        static::updateOrCreate(['key' => $key], ['value' => $value, 'group' => $group]);
    }

    // Semua pengaturan sebagai array ['key' => 'value'], berguna untuk dikirim ke Inertia
    public static function allAsArray(): array
    {
        return static::pluck('value', 'key')->all();
    }
}
