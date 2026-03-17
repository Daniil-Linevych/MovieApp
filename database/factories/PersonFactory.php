<?php

namespace Database\Factories;

use Illuminate\Database\Eloquent\Factories\Factory;
use App\Enums\PersonType;
use App\Models\Person;

/**
 * @extends \Illuminate\Database\Eloquent\Factories\Factory<\App\Models\Person>
 */
class PersonFactory extends Factory
{
    /**
     * Define the model's default state.
     *
     * @return array<string, mixed>
     */
    public function definition(): array
    {
        return [
            'name_en' => fake('en_US')->name(),
            'name_uk' => fake('uk_UA')->name(),
            'photo'   => null,
            'type'    => fake()->randomElement(PersonType::cases()),
        ];
    }

    public function actor(): static
    {
        return $this->state(['type' => PersonType::ACTOR]);
    }

    public function director(): static
    {
        return $this->state(['type' => PersonType::DIRECTOR]);
    }

    public function writer(): static
    {
        return $this->state(['type' => PersonType::WRITER]);
    }

    public function composer(): static
    {
        return $this->state(['type' => PersonType::COMPOSER]);
    }
}
