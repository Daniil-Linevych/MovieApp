<?php

namespace App\Models;

use App\Concerns\HasLocalizedFields;
use Illuminate\Database\Eloquent\Model;

class Movie extends Model
{
    use HasLocalizedFields;

    protected $fillable = [
        'status', 'title_uk', 'title_en',
        'description_uk', 'description_en',
        'poster', 'youtube_trailer_id',
        'release_year', 'watch_start', 'watch_end',
    ];

    protected $casts = [
        'watch_start' => 'date',
        'watch_end'   => 'date',
    ];

    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }

    public function persons()
    {
        return $this->belongsToMany(Person::class)->withPivot('role');
    }

    public function screenshots()
    {
        return $this->hasMany(MovieScreenshot::class);
    }
}
