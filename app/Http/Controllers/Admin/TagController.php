<?php

namespace App\Http\Controllers\Admin;

use App\Models\Tag;
use App\Http\Resources\TagResource;
use Inertia\Inertia;
use App\Http\Requests\StoreTagRequest;
use App\Actions\CreateTagAction;
use App\Http\Controllers\Controller;

class TagController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        $tags = Tag::withCount(['movies', 'persons'])->latest()->paginate(config('pagination.tags_per_page'));

        return Inertia::render('Admin/Tags/Index', [
            'tags' => TagResource::collection($tags)
        ]);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        return Inertia::render('Admin/Tags/Create');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(StoreTagRequest $request, CreateTagAction $action)
    {
        $action->execute($request->validated());

        return redirect()->route('admin.tags.index');
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(Tag $tag)
    {
        $tag->delete();

        return redirect()->back();
    }

    public function quickStore(StoreTagRequest $request, CreateTagAction $action)
    {
        $tag = $action->execute($request->validated());

        return response()->json(TagResource::make($tag));
    }
}
