import { type TagShort } from "@/types/tag"

type TagListProps = {
    tags?: TagShort[]
}
export function TagList({tags}:TagListProps){

    return (
        tags && tags.length > 0 && (
            <div className="flex flex-wrap gap-1.5">
                {tags.map(tag => (
                    <span key={tag.id} className="px-2.5 py-1 bg-gray-100 text-gray-600 rounded-full text-sm">
                        {tag.localized_name}
                    </span>
                ))}
            </div>
        )
    )
}