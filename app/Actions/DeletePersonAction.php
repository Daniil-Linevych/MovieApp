<?php

namespace App\Actions;

use App\Models\Person;
use Illuminate\Support\Facades\Storage;

class DeletePersonAction
{

    public function __construct()
    {
        //
    }


    public function execute(Person $person = null)
    {
        if ($person->photo) {
            Storage::disk('public')->delete($person->photo);
        }

        $person->delete();

        return $person;
    }
}
