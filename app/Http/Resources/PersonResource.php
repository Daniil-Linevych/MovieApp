<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class PersonResource extends JsonResource
{
    /**
     * Transform the resource into an array.
     *
     * @return array<string, mixed>
     */
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'name_en' => $this->name_en,
            'name_uk' => $this->name_uk,
            'localized_name' => $this->localized('name'),
            'photo' => $this->photo ? Storage::url($this->photo) : null,
            'type' => $this->type->value,
            'tags' => $this->tags->map(fn ($tag) => [
                'id' => $tag->id,
                'name_en' => $tag->name_en,
                'name_uk' => $tag->name_uk,
                'localized_name' => $tag->localized('name'),
                'slug' => $tag->slug,
            ]),
            'movies_count' => $this->movies()->count(),
        ];
    }
}
