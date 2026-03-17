<?php

namespace App\Http\Controllers;

use App\Http\Resources\MovieResource;
use App\Models\Movie;
use Inertia\Inertia;

class MovieController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $movies = Movie::with('tags')->latest()->paginate(config('pagination.movies_per_page'));

        return Inertia::render('Movies/Index', [
            'movies' => MovieResource::collection($movies),
        ]);
    }


    /**
     * Display the specified resource.
     */
    public function show(Movie $movie)
    {
        $movie->load(['tags', 'persons', 'screenshots']);

        return Inertia::render('Movies/Show', [
            'movie' => new MovieResource($movie),
        ]);
    }
}
