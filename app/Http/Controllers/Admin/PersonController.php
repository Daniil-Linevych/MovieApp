<?php

namespace App\Http\Controllers\Admin;

use App\Actions\DeletePersonAction;
use App\Models\Person;
use App\Models\Tag;
use Inertia\Inertia;
use App\Http\Requests\StorePersonRequest;
use App\Actions\StorePersonAction;
use App\Http\Resources\PersonResource;
use App\Http\Resources\TagResource;
use App\Http\Controllers\Controller;

class PersonController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $persons = Person::with('tags')->latest()->paginate(config('pagination.persons_per_page'));

        return Inertia::render('Admin/Persons/Index', [
            'persons' => PersonResource::collection($persons)
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $tags = Tag::all();

        return Inertia::render('Admin/Persons/Create', [
            'tags' => TagResource::collection($tags),
        ]);
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StorePersonRequest $request, StorePersonAction $action)
    {
        $action->execute($request->validated());

        return redirect()->route('admin.persons.index');
    }

    /**
     * Display the specified resource.
     */
    public function show(Person $person)
    {
        $person->load('tags');

        return Inertia::render('Admin/Persons/Show', [
            'person' => new PersonResource($person),
        ]);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(Person $person)
    {
        $tags = Tag::all();
        $person->load('tags');

        return Inertia::render('Admin/Persons/Create', [
            'person' => new PersonResource($person),
            'tags' => TagResource::collection($tags),
        ]);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(StorePersonRequest $request, Person $person, StorePersonAction $action)
    {
        $action->execute($request->validated(), $person);

        return redirect()->route('admin.persons.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Person $person, DeletePersonAction $action)
    {
        $action->execute($person);

        return redirect()->route('admin.persons.index');
    }
}
