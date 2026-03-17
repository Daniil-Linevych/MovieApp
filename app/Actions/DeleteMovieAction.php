<?php

namespace App\Actions;

use App\Models\Movie;
use Illuminate\Support\Facades\Storage;

class DeleteMovieAction
{
    public function execute(Movie $movie): Movie
    {
        if ($movie->poster) {
            Storage::disk('public')->delete($movie->poster);
        }

        $movie->delete();

        return $movie;
    }
}
