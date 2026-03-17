import { Head, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Film, Tag, Users, ImageIcon, Youtube } from 'lucide-react';
import { DeleteButton } from '@/components/delete-button';
import { EditButton } from '@/components/edit-button';
import { BackButton } from '@/components/back-button';
import { PageData } from '@/types/data';
import { Movie, MovieScreenshot } from '@/types/movie';

export default function Show() {
    const { movie } = usePage<{ movie: PageData<Movie> }>().props;
    console.log(movie);
    const movieData = movie.data;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Movies', href: '/admin/movies' },
        { title: movieData.localized_title, href: `/admin/movies/${movieData.id}` },
    ];

    const handleDeleteScreenshot = (id: number) => {
        if (!confirm('Delete this screenshot?')) return;
        router.delete(`/admin/movies/${movieData.id}/screenshots/${id}`, { preserveScroll: true });
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={movieData.title_en} />

            <div className="p-4 max-w-5xl mx-auto space-y-6">

                <div className="rounded-xl border bg-white p-6 flex items-start gap-6">
                    {movieData.poster ? (
                        <img
                            src={movieData.poster}
                            alt={movieData.title_en}
                            className="w-32 h-44 object-cover rounded-lg border shrink-0"
                        />
                    ) : (
                        <div className="w-32 h-44 bg-gray-100 rounded-lg border flex items-center justify-center shrink-0">
                            <Film size={40} className="text-gray-300" />
                        </div>
                    )}

                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold">{movieData.title_en}</h1>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                movieData.status ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-500'
                            }`}>
                                {movieData.status ? 'Visible' : 'Hidden'}
                            </span>
                        </div>
                        <p className="text-gray-500 mb-2">{movieData.title_uk}</p>

                        <div className="flex flex-wrap gap-3 text-sm text-gray-500 mb-3">
                            {movieData.release_year && <span>📅 {movieData.release_year}</span>}
                            {movieData.watch_start && <span>▶ {movieData.watch_start}</span>}
                            {movieData.watch_end && <span>⏹ {movieData.watch_end}</span>}
                            {movieData.youtube_trailer_id && (
                                <a
                                    href={`https://youtube.com/watch?v=${movieData.youtube_trailer_id}`}
                                    target="_blank"
                                    rel="noreferrer"
                                    className="flex items-center gap-1 text-red-500 hover:underline"
                                >
                                    <Youtube size={14} /> Trailer
                                </a>
                            )}
                        </div>

                        {movieData.localized_description && (
                            <p className="text-sm text-gray-600 mb-4 line-clamp-3">{movieData.localized_description}</p>
                        )}

                        <div className="flex gap-2">
                            <EditButton href={`/admin/movies/${movieData.id}/edit`} />
                            <DeleteButton entity={movieData.localized_title} url={`/admin/movies/${movieData.id}`} />
                            <BackButton href="/admin/movies" />
                        </div>
                    </div>
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold mb-3 text-gray-700">
                        <Tag size={16} /> Tags ({movieData.tags?.length ?? 0})
                    </h2>
                    {!movieData.tags?.length ? (
                        <p className="text-gray-400 text-sm">No tags assigned.</p>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {movieData.tags.map((tag) => (
                                <span key={tag.id} className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm">
                                    {tag.localized_name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold mb-3 text-gray-700">
                        <Users size={16} /> Persons ({movieData.persons?.length ?? 0})
                    </h2>
                    {!movieData.persons?.length ? (
                        <p className="text-gray-400 text-sm">No persons assigned.</p>
                    ) : (
                        <div className="flex flex-wrap gap-3">
                            {movieData.persons.map((person) => (
                                <div key={person.id} className="flex items-center gap-2 px-3 py-2 border rounded-lg text-sm">
                                    {person.photo ? (
                                        <img src={person.photo} alt={person.localized_name} className="w-7 h-7 rounded-full object-cover" />
                                    ) : (
                                        <div className="w-7 h-7 rounded-full bg-gray-100 flex items-center justify-center text-gray-400 text-xs">
                                            {person.localized_name[0]}
                                        </div>
                                    )}
                                    <div>
                                        <p className="font-medium">{person.localized_name}</p>
                                        <p className="text-gray-400 text-xs">{person.type}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold mb-3 text-gray-700">
                        <ImageIcon size={16} /> Screenshots ({movieData.screenshots?.length ?? 0})
                    </h2>
                    {!movieData.screenshots?.length ? (
                        <p className="text-gray-400 text-sm">No screenshots.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {movieData.screenshots.map((screenshot: MovieScreenshot) => (
                                <div key={screenshot.id} className="relative group rounded-lg overflow-hidden border">
                                    <img
                                        src={`/storage/${screenshot.path}`}
                                        alt=""
                                        className="w-full h-28 object-cover"
                                    />
                                    <button
                                        onClick={() => handleDeleteScreenshot(screenshot.id)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-6 h-6 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity text-xs"
                                    >
                                        ×
                                    </button>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}