<?php

namespace App\Http\Controllers\Admin;

use App\Actions\DeleteScreenshotAction;
use App\Actions\StoreScreenshotAction;
use App\Http\Requests\StoreScreenshotsRequest;
use App\Models\Movie;
use App\Models\MovieScreenshot;
use App\Http\Controllers\Controller;


class MovieScreenshotController extends Controller
{

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreScreenshotsRequest $request, Movie $movie, StoreScreenshotAction $action)
    {
        $action->execute($request->validated(), $movie);

        return back();
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Movie $movie, MovieScreenshot $screenshot, DeleteScreenshotAction $action)
    {
        $action->execute($screenshot);

        return back();
    }
}
