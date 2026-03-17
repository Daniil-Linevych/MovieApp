<?php

namespace App\Concerns;

trait HasLocalizedFields
{

    public function localized(string $field): ?string
    {

        $locale = app()->getLocale();
        $column = $field . '_' . $locale;

        if (!array_key_exists($column, $this->attributes)) {
            return null;
        }

        return $this->$column;
    }
}
