<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Builder;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\MorphMany;

class HouseType extends Model
{
    use HasFactory;

    protected $fillable = [
        'project_id', 'name', 'slug', 'building_area', 'land_area',
        'bedrooms', 'bathrooms', 'price', 'category', 'thumbnail',
        'description', 'is_published',
    ];

    protected $casts = [
        'building_area' => 'integer',
        'land_area' => 'integer',
        'bedrooms' => 'integer',
        'bathrooms' => 'integer',
        'price' => 'integer',
        'is_published' => 'boolean',
    ];

    public function project(): BelongsTo
    {
        return $this->belongsTo(Project::class);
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
}
