import { PersonShort } from "./person"
import { TagShort } from "./tag"


export interface Movie {
    id: number;
    title_en: string;
    title_uk: string;
    localized_title: string;
    description_en: string | null;
    description_uk: string | null;
    localized_description: string | null;
    poster: string | null;
    youtube_trailer_id: string | null;
    release_year: number | null;
    status: boolean;
    watch_start: string | null;
    watch_end: string | null;
    tags?: TagShort[];
    persons?: PersonShort[];
    screenshots?: MovieScreenshot[];
}


export interface MovieScreenshot {
    id: number;
    path: string;
}

export interface MovieFormData {
    title_en: string;
    title_uk: string;
    description_en: string;
    description_uk: string;
    poster: File | null;
    youtube_trailer_id: string;
    release_year: string;
    status: boolean;
    watch_start: string;
    watch_end: string;
    tag_ids: number[];
    person_ids: number[];
    screenshots: File[];
    _method?: string;
}

export type MovieShort = Pick<Movie, 'id' | 'localized_title' | 'poster' | 'status'>

