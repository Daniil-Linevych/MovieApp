<?php

namespace App\Http\Controllers\Admin;

use App\Actions\DeleteMovieAction;
use App\Actions\StoreMovieAction;
use App\Http\Requests\StoreMovieRequest;
use App\Http\Resources\MovieResource;
use App\Http\Resources\PersonResource;
use App\Http\Resources\TagResource;
use App\Models\Movie;
use App\Models\Person;
use App\Models\Tag;
use Inertia\Inertia;
use App\Http\Controllers\Controller;

class MovieController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $movies = Movie::with('tags')->latest()->paginate(config('pagination.movies_per_page'));

        return Inertia::render('Admin/Movies/Index', [
            'movies' => MovieResource::collection($movies),
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Movies/Create', [
            'tags'    => TagResource::collection(Tag::all()),
            'persons' => PersonResource::collection(Person::all()),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreMovieRequest $request, StoreMovieAction $action)
    {
        $action->execute($request->validated());

        return redirect()->route('admin.movies.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Movie $movie)
    {
        $movie->load(['tags', 'persons', 'screenshots']);

        return Inertia::render('Admin/Movies/Show', [
            'movie' => new MovieResource($movie),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Movie $movie)
    {
        $movie->load(['tags', 'persons']);

        return Inertia::render('Admin/Movies/Create', [
            'movie'   => new MovieResource($movie),
            'tags'    => TagResource::collection(Tag::all()),
            'persons' => PersonResource::collection(Person::all()),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StoreMovieRequest $request, Movie $movie, StoreMovieAction $action)
    {
        $action->execute($request->validated(), $movie);

        return redirect()->route('admin.movies.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Movie $movie, DeleteMovieAction $action)
    {
        $action->execute($movie);

        return redirect()->route('admin.movies.index');
    }
}
