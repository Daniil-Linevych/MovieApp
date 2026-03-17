<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;

class StoreMovieRequest extends FormRequest
{
    /**
     * Determine if the user is authorized to make this request.
     */
    public function authorize(): bool
    {
        return auth()->check();
    }

    /**
     * Get the validation rules that apply to the request.
     *
     * @return array<string, \Illuminate\Contracts\Validation\ValidationRule|array<mixed>|string>
     */
    public function rules(): array
    {
        return [
            'title_uk'           => ['required', 'string', 'max:200'],
            'title_en'           => ['required', 'string', 'max:200'],
            'description_uk'     => ['nullable', 'string'],
            'description_en'     => ['nullable', 'string'],
            'status'             => ['required', 'boolean'],
            'poster'             => ['nullable', 'image', 'max:4096'],
            'youtube_trailer_id' => ['nullable', 'string', 'max:50'],
            'release_year'       => ['nullable', 'integer', 'min:1900', 'max:2100'],
            'watch_start'        => ['nullable', 'date'],
            'watch_end'          => ['nullable', 'date', 'after_or_equal:watch_start'],
            'tag_ids'            => ['nullable', 'array'],
            'tag_ids.*'          => ['exists:tags,id'],
            'person_ids'         => ['nullable', 'array'],
            'person_ids.*'       => ['exists:persons,id'],
            'screenshots'        => ['nullable', 'array'],
            'screenshots.*'      => ['image', 'max:4096'],
        ];
    }
}
