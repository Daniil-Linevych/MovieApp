<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class TagResource extends JsonResource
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
            'slug' => $this->slug,
            'movies_count' => $this->movies_count,
            'persons_count' => $this->persons_count,
        ];
    }
}
