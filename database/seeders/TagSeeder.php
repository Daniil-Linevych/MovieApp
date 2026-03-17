<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Tag;
use Illuminate\Support\Str;

class TagSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $tags = [
            ['name_en' => 'Action', 'name_uk' => 'Екшн'],
            ['name_en' => 'Comedy', 'name_uk' => 'Комедія'],
            ['name_en' => 'Drama', 'name_uk' => 'Драма'],
            ['name_en' => 'Horror', 'name_uk' => 'Жахи'],
            ['name_en' => 'Adventure', 'name_uk' => 'Пригоди'],
            ['name_en' => 'Romance', 'name_uk' => 'Романтика'],
            ['name_en' => 'Sci-Fi', 'name_uk' => 'Наукова фантастика'],
            ['name_en' => 'Thriller', 'name_uk' => 'Трилер'],
            ['name_en' => 'Mystery', 'name_uk' => 'Містика'],
            ['name_en' => 'Fantasy', 'name_uk' => 'Фентезі'],
            ['name_en' => 'Animation', 'name_uk' => 'Анімація'],
            ['name_en' => 'Documentary', 'name_uk' => 'Документальний'],
            ['name_en' => 'Crime', 'name_uk' => 'Кримінал'],
            ['name_en' => 'Family', 'name_uk' => 'Сімейний'],
            ['name_en' => 'Musical', 'name_uk' => 'Мюзикл'],
            ['name_en' => 'War', 'name_uk' => 'Військовий'],
            ['name_en' => 'Biography', 'name_uk' => 'Біографія'],
            ['name_en' => 'Sport', 'name_uk' => 'Спорт'],
            ['name_en' => 'History', 'name_uk' => 'Історичний'],
            ['name_en' => 'Western', 'name_uk' => 'Вестерн'],
        ];

        foreach ($tags as $tag) {
            Tag::create([
                'name_en' => $tag['name_en'],
                'name_uk' => $tag['name_uk'],
                'slug' => Str::slug($tag['name_en']),
            ]);
        }
    }
}
