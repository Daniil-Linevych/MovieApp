import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import Pagination from '@/components/ui/pagination';
import type { BreadcrumbItem } from '@/types';
import type { MetaObject } from '@/types/data';
import { Film } from 'lucide-react';
import { CreateButton } from '@/components/create-button';
import { DeleteButton } from '@/components/delete-button';
import { ViewButton } from '@/components/view-button';
import { Movie } from '@/types/movie';

const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Movies', href: '/admin/movies' },
];

export default function Index() {
    const { movies } = usePage<{ movies: { data: Movie[]; meta: MetaObject } }>().props;

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Movies" />
            <CreateButton text="New Movie" href="/admin/movies/create" />

            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border bg-white">
                    <table className="w-full text-left">
                        <thead className="border-b bg-gray-50">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Poster</th>
                                <th className="p-3">Title (EN)</th>
                                <th className="p-3">Title (UK)</th>
                                <th className="p-3">Year</th>
                                <th className="p-3">Status</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {movies.data.map((movie) => (
                                <tr key={movie.id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="p-3 text-gray-500">{movie.id}</td>
                                    <td className="p-3">
                                        {movie.poster ? (
                                            <img
                                                src={movie.poster}
                                                alt={movie.title_en}
                                                className="w-10 h-14 object-cover rounded border"
                                            />
                                        ) : (
                                            <div className="w-10 h-14 bg-gray-100 rounded border flex items-center justify-center">
                                                <Film size={18} className="text-gray-300" />
                                            </div>
                                        )}
                                    </td>
                                    <td className="p-3 font-medium">{movie.title_en}</td>
                                    <td className="p-3 text-gray-600">{movie.title_uk}</td>
                                    <td className="p-3 text-gray-600">{movie.release_year ?? '—'}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                                            movie.status
                                                ? 'bg-green-100 text-green-700'
                                                : 'bg-gray-100 text-gray-500'
                                        }`}>
                                            {movie.status ? 'Visible' : 'Hidden'}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-2">
                                            <ViewButton href={`/admin/movies/${movie.id}`} />
                                            <DeleteButton entity={movie.localized_title} url={`/admin/movies/${movie.id}`} />
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination links={movies.meta.links} />
            </div>
        </AppLayout>
    );
}