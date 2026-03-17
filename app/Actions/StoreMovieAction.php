<?php

namespace App\Actions;

use App\Concerns\FileUploader;
use App\Models\Movie;
use Illuminate\Http\UploadedFile;

class StoreMovieAction
{
    use FileUploader;

    public function execute(array $data, ?Movie $movie = null): Movie
    {
        if (isset($data['poster']) && $data['poster'] instanceof UploadedFile) {
            $data['poster'] = $this->uploadFile($data['poster'], 'movies/posters');
        } else {
            unset($data['poster']);
        }

        if (isset($data['screenshots'])) {
            foreach ($data['screenshots'] as $file) {
                if ($file instanceof UploadedFile) {
                    $path = $this->uploadFile($file, 'movies/screenshots');
                    $movie->screenshots()->create(['path' => $path]);
                }
            }
        }


        $tag_ids    = $data['tag_ids'] ?? [];
        $person_ids = $data['person_ids'] ?? [];
        unset($data['tag_ids'], $data['person_ids']);

        if ($movie) {
            $movie->update($data);
        } else {
            $movie = Movie::create($data);
        }

        $movie->tags()->sync($tag_ids);
        $movie->persons()->sync($person_ids);

        return $movie;
    }
}
