<?php

namespace App\Concerns;

use Illuminate\Http\UploadedFile;

trait FileUploader
{
    public function uploadFile(UploadedFile $file, string $path)
    {
        return $file->store($path, 'public');
    }
}
