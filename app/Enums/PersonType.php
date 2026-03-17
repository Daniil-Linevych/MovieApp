<?php

namespace App\Enums;

enum PersonType: string
{
    case DIRECTOR = 'director';
    case WRITER = 'writer';
    case ACTOR = 'actor';
    case COMPOSER = 'composer';
}
