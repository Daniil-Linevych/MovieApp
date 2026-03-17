<?php

namespace Database\Seeders;

use App\Models\Movie;
use App\Models\Person;
use App\Models\Tag;
use Illuminate\Database\Seeder;

class MovieSeeder extends Seeder
{
    private array $movies = [
        [
            'title_en' => 'Shadows of Kyiv',
            'title_uk' => 'Тіні Києва',
            'description_en' => 'A thrilling story set in the streets of Kyiv where a detective uncovers a dangerous conspiracy.',
            'description_uk' => 'Захоплива історія на вулицях Києва, де детектив розкриває небезпечну змову.',
            'release_year' => 2021,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [1, 8, 13],
            'directors' => [11],
            'actors' => [1, 4, 8],
            'writers' => [16],
            'composers' => [19],
        ],
        [
            'title_en' => 'Carpathian Summer',
            'title_uk' => 'Карпатське літо',
            'description_en' => 'A heartwarming family drama about love and reconciliation in the mountains of western Ukraine.',
            'description_uk' => 'Зворушлива сімейна драма про кохання та примирення в горах Західної України.',
            'release_year' => 2020,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [3, 6, 14],
            'directors' => [12],
            'actors' => [2, 3, 9],
            'writers' => [17],
            'composers' => [20],
        ],
        [
            'title_en' => 'The Last Laugh',
            'title_uk' => 'Останній сміх',
            'description_en' => 'A comedy about a small-town comedian who accidentally becomes a national celebrity overnight.',
            'description_uk' => 'Комедія про коміка з маленького міста, який випадково стає зіркою за одну ніч.',
            'release_year' => 2022,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [2, 14],
            'directors' => [13],
            'actors' => [5, 6, 10],
            'writers' => [16],
            'composers' => [19],
        ],
        [
            'title_en' => 'Dark Forest',
            'title_uk' => 'Темний ліс',
            'description_en' => 'A group of friends ventures into an ancient forest and discovers terrifying secrets.',
            'description_uk' => 'Група друзів вирушає до стародавнього лісу та відкриває жахливі таємниці.',
            'release_year' => 2023,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [4, 9],
            'directors' => [14],
            'actors' => [1, 7, 8],
            'writers' => [18],
            'composers' => [20],
        ],
        [
            'title_en' => 'Stars Above the Steppe',
            'title_uk' => 'Зорі над степом',
            'description_en' => 'An epic historical saga following three generations of a Ukrainian family across turbulent centuries.',
            'description_uk' => 'Епічна історична сага про три покоління української родини крізь бурхливі століття.',
            'release_year' => 2019,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [3, 19, 17],
            'directors' => [15],
            'actors' => [2, 4, 5, 9],
            'writers' => [17],
            'composers' => [19],
        ],
        [
            'title_en' => 'Galaxy Protocol',
            'title_uk' => 'Галактичний протокол',
            'description_en' => 'In the year 2150, a Ukrainian scientist discovers a signal that could change humanity forever.',
            'description_uk' => 'У 2150 році українська вчена отримує сигнал, який може назавжди змінити людство.',
            'release_year' => 2023,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [7, 8, 1],
            'directors' => [11],
            'actors' => [3, 6, 10],
            'writers' => [16],
            'composers' => [20],
        ],
        [
            'title_en' => 'The Forgotten Song',
            'title_uk' => 'Забута пісня',
            'description_en' => 'A musician rediscovers a lost folk melody that holds the key to her family\'s past.',
            'description_uk' => 'Музикантка знаходить забуту народну мелодію, яка є ключем до минулого її родини.',
            'release_year' => 2021,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [15, 3, 17],
            'directors' => [12],
            'actors' => [7, 9],
            'writers' => [18],
            'composers' => [19],
        ],
        [
            'title_en' => 'Iron Will',
            'title_uk' => 'Залізна воля',
            'description_en' => 'The true story of a Ukrainian athlete who overcomes impossible odds to compete at the world stage.',
            'description_uk' => 'Справжня історія українського спортсмена, який долає неймовірні перешкоди заради виступу на світовій арені.',
            'release_year' => 2022,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [18, 17, 3],
            'directors' => [13],
            'actors' => [1, 5, 8],
            'writers' => [17],
            'composers' => [20],
        ],
        [
            'title_en' => 'Dragon Mountains',
            'title_uk' => 'Гори драконів',
            'description_en' => 'A young hero embarks on a magical quest through enchanted lands to save his kingdom.',
            'description_uk' => 'Молодий герой вирушає у чарівну подорож зачарованими землями, щоб врятувати своє королівство.',
            'release_year' => 2020,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [10, 5, 14],
            'directors' => [14],
            'actors' => [2, 6, 7, 10],
            'writers' => [16],
            'composers' => [19],
        ],
        [
            'title_en' => 'Frontline',
            'title_uk' => 'Лінія фронту',
            'description_en' => 'A powerful war drama following a unit of soldiers defending their homeland with courage and sacrifice.',
            'description_uk' => 'Потужна воєнна драма про підрозділ солдатів, які захищають батьківщину з мужністю та самопожертвою.',
            'release_year' => 2023,
            'youtube_trailer_id' => null,
            'status' => true,
            'tags' => [16, 3, 1],
            'directors' => [15],
            'actors' => [1, 4, 8, 10],
            'writers' => [18],
            'composers' => [20],
        ],
    ];

    public function run(): void
    {
        foreach ($this->movies as $data) {
            $movie = Movie::create([
                'title_en'           => $data['title_en'],
                'title_uk'           => $data['title_uk'],
                'description_en'     => $data['description_en'],
                'description_uk'     => $data['description_uk'],
                'release_year'       => $data['release_year'],
                'youtube_trailer_id' => $data['youtube_trailer_id'],
                'status'             => $data['status'],
                'poster'             => null,
                'watch_start'        => null,
                'watch_end'          => null,
            ]);

            $movie->tags()->sync($data['tags']);

            $personIds = array_merge(
                $data['directors'],
                $data['actors'],
                $data['writers'],
                $data['composers'],
            );

            $movie->persons()->sync($personIds);
        }
    }
}
