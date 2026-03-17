<?php

namespace App\Actions;

use Illuminate\Support\Facades\Storage;
use App\Models\MovieScreenshot;

class DeleteScreenshotAction
{

    public function __construct()
    {
        //
    }


    public function execute(MovieScreenshot $screenshot): MovieScreenshot
    {

        Storage::disk('public')->delete($screenshot->path);
        $screenshot->delete();

        return $screenshot;
    }
}
