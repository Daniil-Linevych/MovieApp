<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;
use Illuminate\Support\Facades\Storage;

class MovieResource extends JsonResource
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
            'title_en' => $this->title_en,
            'title_uk' => $this->title_uk,
            'localized_title' => $this->localized('title'),
            'description_en' => $this->description_en,
            'description_uk' => $this->description_uk,
            'localized_description' => $this->localized('description'),
            'poster' => $this->poster ? Storage::url($this->poster) : null,
            'youtube_trailer_id' => $this->youtube_trailer_id,
            'release_year' => $this->release_year,
            'tags' => $this->tags->map(fn ($tag) => [
                'id' => $tag->id,
                'name_en' => $tag->name_en,
                'name_uk' => $tag->name_uk,
                'localized_name' => $tag->localized('name'),
                'slug' => $tag->slug,
            ]),
            'persons' => $this->persons->map(fn ($person) => [
                'id' => $person->id,
                'name_en' => $person->name_en,
                'name_uk' => $person->name_uk,
                'localized_name' => $person->localized('name'),
                'type' => $person->type->value,
                'photo' => $person->photo,
            ]),
            'screenshots' => $this->screenshots->map(fn ($screenshot) => [
                'id' => $screenshot->id,
                'path' => $screenshot->path
            ])
        ];
    }
}
