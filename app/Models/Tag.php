<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use App\Concerns\HasLocalizedFields;

class Tag extends Model
{
    use HasLocalizedFields;

    protected $fillable = ['name_uk', 'name_en', 'slug'];

    public function movies()
    {
        return $this->belongsToMany(Movie::class);
    }

    public function persons()
    {
        return $this->belongsToMany(Person::class);
    }
}
