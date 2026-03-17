<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Person;

class PersonSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        Person::factory()->count(10)->actor()->create();
        Person::factory()->count(5)->director()->create();
        Person::factory()->count(3)->writer()->create();
        Person::factory()->count(2)->composer()->create();
    }
}
