<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use App\Enums\PersonType;
use Illuminate\Validation\Rules\Enum;

class StorePersonRequest extends FormRequest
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

            'name_uk' => ['required', 'string', 'max:200'],
            'name_en' => ['required', 'string', 'max:200'],
            'type'    => ['required', new Enum(PersonType::class)],
            'photo'   => ['nullable', 'image', 'max:4096'],
            'tag_ids'    => ['nullable', 'array'],
            'tag_ids.*'  => ['exists:tags,id'],
        ];
    }
}
