<?php

namespace App\Actions;

use App\Concerns\FileUploader;
use App\Models\Person;
use Illuminate\Http\UploadedFile;

class StorePersonAction
{
    use FileUploader;

    public function __construct()
    {
        //
    }


    public function execute(array $data, ?Person $person = null): Person
    {
        if (isset($data['photo']) && $data['photo'] instanceof UploadedFile) {
            $data['photo'] = $this->uploadFile($data['photo'], 'persons');
        } else {
            unset($data['photo']);
        }

        $tags = $data['tag_ids'] ?? [];
        unset($data['tag_ids']);


        if ($person) {
            $person->update($data);
        } else {
            $person = Person::create($data);
        }

        $person->tags()->sync($tags);

        return $person;
    }
}
