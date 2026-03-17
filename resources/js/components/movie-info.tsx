import { TagShort } from "@/types/tag";
import { TagList } from "./tag-list";

type MovieInfoProps = {
    title: string,
    description?: string | null,
    release_year: number | null,
    watch_start: string | null,
    watch_end: string | null,
    tags?: TagShort[],
}

export function MovieInfo({title, description, release_year, watch_end, watch_start, tags}:MovieInfoProps){
    return (
        <div className="flex-1 space-y-3">
            <h1 className="text-2xl font-bold text-gray-900">{title}</h1>

            <div className="flex flex-wrap gap-3 text-sm text-gray-500">
                {release_year && <span>{release_year}</span>}
                {watch_start && (
                    <span>Watched: {watch_start}{watch_end ? ` — ${watch_end}` : ''}</span>
                )}
            </div>

            <TagList tags={tags}/>

            {description && (
                <p className="text-gray-600 text-sm leading-relaxed">{description}</p>
            )}
        </div>
    )
}