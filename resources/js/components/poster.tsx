import { Film } from "lucide-react"

type PosterProps = {
    poster: string | null,
    title?: string,
}

export function Poster({poster, title}:PosterProps){
    return (
        <div className="shrink-0 w-40 sm:w-52">
            <div className="aspect-[2/3] rounded-xl overflow-hidden bg-gray-100 border">
                {poster ? (
                    <img src={poster} alt={title} className="w-full h-full object-cover" />
                ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-300">
                    <Film size={40} />
                </div>
                )}
            </div>
        </div>)
}