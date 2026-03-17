import { MovieShort } from "./movie";
import { TagShort } from "./tag";

export interface Person {
    id: number;
    name_en: string;
    name_uk: string;
    localized_name: string;
    photo: File | null;
    type: PersonType;
    tags: TagShort[];
    movies: MovieShort[];
}

export interface PersonShort {
    id: number;
    localized_name: string;
    type: string;
    photo: string | null;
}

export type PersonType = 'actor' | 'director' | 'writer' | 'composer';

export type PersonFormData = Pick<Person, 'name_en' | 'name_uk' | 'type' | 'photo'>
                                     & {_method?: string, tag_ids: number[]}