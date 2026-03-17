<?php

namespace App\Actions;

use App\Concerns\FileUploader;
use App\Models\Movie;

class StoreScreenshotAction
{
    use FileUploader;

    public function __construct()
    {
        //
    }


    public function execute(array $data, ?Movie $movie = null): Movie
    {

        foreach ($data['screenshots'] as $file) {
            $path = $this->uploadFile($file, 'movies/screenshots');
            $movie->screenshots()->create(['path' => $path]);
        }

        return $movie;
    }
}
