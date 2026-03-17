export interface Tag {
    id: number
    name_en: string
    name_uk: string
    localized_name: string
    slug: string
    movies_count: number
    persons_count: number
}

export type TagCreate = Pick<Tag, 'name_en' | 'name_uk' | 'slug'>;

export type TagShort = Pick<Tag, 'id' | 'localized_name'>
