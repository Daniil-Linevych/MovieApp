import { usePage, Link } from '@inertiajs/react';
import PublicLayout from '@/layouts/public-layout';
import Pagination from '@/components/ui/pagination';
import type { MetaObject } from '@/types/data';
import { Movie } from '@/types/movie';
import { Film } from 'lucide-react';

export default function Index() {
    const { movies } = usePage<{ movies: { data: Movie[]; meta: MetaObject } }>().props;

    return (
        <PublicLayout title="Movies">
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Movies</h1>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                {movies.data.map((movie) => (
                    <Link
                        key={movie.id}
                        href={`/movies/${movie.id}`}
                        className="group block"
                    >
                        {/* Poster */}
                        <div className="aspect-[2/3] rounded-lg overflow-hidden bg-gray-100 border mb-2">
                            {movie.poster ? (
                                <img
                                    src={movie.poster}
                                    alt={movie.localized_title}
                                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                                />
                            ) : (
                                <div className="w-full h-full flex items-center justify-center text-gray-300">
                                    <Film size={32} />
                                </div>
                            )}
                        </div>

                        {/* Info */}
                        <p className="font-medium text-sm text-gray-900 truncate group-hover:text-black">
                            {movie.localized_title}
                        </p>

                        {movie.release_year && (
                            <p className="text-xs text-gray-400 mb-1">{movie.release_year}</p>
                        )}

                        {movie.tags && movie.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1">
                                {movie.tags.slice(0, 2).map(tag => (
                                    <span
                                        key={tag.id}
                                        className="px-1.5 py-0.5 bg-gray-100 text-gray-500 rounded text-xs"
                                    >
                                        {tag.localized_name}
                                    </span>
                                ))}
                                {movie.tags.length > 2 && (
                                    <span className="text-xs text-gray-400">+{movie.tags.length - 2}</span>
                                )}
                            </div>
                        )}
                    </Link>
                ))}
            </div>

            <div className="mt-8">
                <Pagination links={movies.meta.links} />
            </div>
        </PublicLayout>
    );
}