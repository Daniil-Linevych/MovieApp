<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Concerns\HasLocalizedFields;
use App\Enums\PersonType;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class Person extends Model
{
    use HasFactory, HasLocalizedFields;

    protected $table = 'persons';
    protected $fillable = ['name_uk', 'name_en', 'photo', 'type'];

    protected $casts = [
        'type' => PersonType::class,
    ];

    public function tags()
    {
        return $this->belongsToMany(Tag::class);
    }

    public function movies()
    {
        return $this->belongsToMany(Movie::class);
    }
}
