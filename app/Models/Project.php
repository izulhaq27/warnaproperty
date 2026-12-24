<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class Project extends Model
{
    use HasFactory;

    protected $fillable = [
        'name', 'slug', 'location', 'description', 'thumbnail',
        'status', 'is_featured', 'is_published', 'maps_url', 'sort_order',
    ];

    protected $casts = [
        'is_featured' => 'boolean',
        'is_published' => 'boolean',
        'sort_order' => 'integer',
    ];

    public function houseTypes(): HasMany
    {
        return $this->hasMany(HouseType::class);
    }

    public function galleryImages(): MorphMany
    {
        return $this->morphMany(GalleryImage::class, 'imageable')->orderBy('sort_order');
    }

    public function contactMessages(): HasMany
    {
        return $this->hasMany(ContactMessage::class);
    }

    public function scopePublished(Builder $query): Builder
    {
        return $query->where('is_published', true);
    }

    public function scopeFeatured(Builder $query): Builder
    {
        return $query->where('is_featured', true);
    }

    // Menambahkan atribut `starting_price` (harga terendah dari tipe rumah proyek ini)
    public function scopeWithStartingPrice(Builder $query): Builder
    {
        return $query->withMin('houseTypes as starting_price', 'price');
    }
}
