import { usePage } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import { PageData } from '@/types/data';
import { Movie } from '@/types/movie';
import { YoutubeTrailer } from '@/components/yotube-trailer';
import { MovieInfo } from '@/components/movie-info';
import { Poster } from '@/components/poster';
import { CastCrewList } from '@/components/cast-list';
import ScreenshotsGrid from '@/components/screenshots-grid';

export default function Show() {
    const { movie } = usePage<{ movie: PageData<Movie> }>().props;
    const m = movie.data;

    return (
        <PublicLayout title={m.localized_title}>
            <div className="space-y-8">

                <div className="flex gap-8 items-start">
                    <Poster poster={m.poster} title={m.localized_title}/>

                    <MovieInfo title={m.localized_title} description={m.localized_description} release_year={m.release_year}
                                watch_start={m.watch_start} watch_end={m.watch_end}/>
                </div>

                <YoutubeTrailer watch_start={m.watch_start} watch_end={m.watch_end} youtube_trailer_id={m.youtube_trailer_id}/>
                
                <CastCrewList persons={m.persons}/>

                <ScreenshotsGrid screenshots={m.screenshots}/>
            </div>
        </PublicLayout>
    );
}