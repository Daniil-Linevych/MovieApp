<?php

namespace App\Actions;

use App\Models\Tag;
use Illuminate\Support\Str;

class CreateTagAction
{
    /**
     * Create a new class instance.
     */
    public function __construct()
    {
        //
    }

    public function execute(array $data): Tag
    {
        $data['slug'] = $data['slug'] ?? Str::slug($data['name_en']);

        return Tag::create($data);
    }
}
