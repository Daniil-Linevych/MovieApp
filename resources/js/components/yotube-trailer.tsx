type YoutubeTrailerProps = {
    watch_start: string | null;
    watch_end: string | null;
    youtube_trailer_id: string | null;
};

export function YoutubeTrailer({
    watch_start,
    watch_end,
    youtube_trailer_id,
}: YoutubeTrailerProps) {
    const now = new Date();

    const watchStart = watch_start ? new Date(watch_start) : null;
    const watchEnd = watch_end ? new Date(watch_end) : null;

    const isVisible =
        !!youtube_trailer_id &&
        (!watchStart || now >= watchStart) &&
        (!watchEnd || now <= watchEnd);

    if (!isVisible) return null;

    return (
        <div className="aspect-video rounded-xl overflow-hidden">
            <iframe
                src={`https://www.youtube.com/embed/${youtube_trailer_id}`}
                className="w-full h-full"
                allowFullScreen
            />
        </div>
    );
}