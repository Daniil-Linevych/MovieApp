import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { UserCircle2, Film, Tag } from 'lucide-react';
import { DeleteButton } from '@/components/delete-button';
import { EditButton } from '@/components/edit-button';
import { BackButton } from '@/components/back-button';
import { PageData } from '@/types/data';
import { Person } from '@/types/person';
 

export default function Show() {
    const { person } = usePage<{ person: PageData<Person>}>().props;
    const personData = person.data 
 
    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Persons', href: '/admin/persons' },
        { title: personData.localized_name, href: `/admin/persons/${personData.id}` },
    ];
 
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={personData.name_en} />
 
            <div className="p-4 max-w-4xl mx-auto space-y-6">

                <div className="rounded-xl border bg-white p-6 flex items-start gap-6">
                    {personData.photo ? (
                        <img
                            src={`${personData.photo}`}
                            alt={personData.name_en}
                            className="w-24 h-24 rounded-full object-cover border-2 border-gray-200 shrink-0"
                        />
                    ) : (
                        <UserCircle2 size={96} className="text-gray-200 shrink-0" />
                    )}
 
                    <div className="flex-1">
                        <div className="flex items-center gap-3 mb-1">
                            <h1 className="text-2xl font-bold">{personData.name_en}</h1>
                            <span className={`px-2 py-0.5 rounded-full text-xs font-medium 'bg-gray-100 text-gray-600'}`}>
                                {personData.type}
                            </span>
                        </div>
                        <p className="text-gray-500 mb-4">{personData.name_uk}</p>
 
                        <div className="flex gap-2">
                            <EditButton href={`/admin/persons/${personData.id}/edit`}/>
                            <DeleteButton entity={`${personData.localized_name}`} url={`/admin/persons/${personData.id}`}/>
                            <BackButton href='/admin/persons'/>
                        </div>
                    </div>
                </div>
 
                <div className="rounded-xl border bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold mb-3 text-gray-700">
                        <Tag size={16} /> Tags ({personData.tags?.length})
                    </h2>
                    {personData.tags?.length === 0 ? (
                        <p className="text-gray-400 text-sm">No tags assigned.</p>
                    ) : (
                        <div className="flex flex-wrap gap-2">
                            {personData.tags && personData.tags.map((tag) => (
                                <span
                                    key={tag.id}
                                    className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-sm"
                                >
                                    {tag.localized_name}
                                </span>
                            ))}
                        </div>
                    )}
                </div>

                <div className="rounded-xl border bg-white p-6">
                    <h2 className="flex items-center gap-2 font-semibold mb-3 text-gray-700">
                        <Film size={16} /> Movies ({personData.movies?.length})
                    </h2>
                    {personData.movies?.length === 0 ? (
                        <p className="text-gray-400 text-sm">No movies assigned.</p>
                    ) : (
                        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                            {personData.movies && personData.movies.map((movie) => (
                                <div key={movie.id} className="rounded-lg border overflow-hidden text-sm">
                                    {movie.poster ? (
                                        <img
                                            src={`/storage/${movie.poster}`}
                                            alt={movie.localized_title}
                                            className="w-full h-32 object-cover"
                                        />
                                    ) : (
                                        <div className="w-full h-32 bg-gray-100 flex items-center justify-center text-gray-300">
                                            <Film size={32} />
                                        </div>
                                    )}
                                    <div className="p-2">
                                        <p className="font-medium truncate">{movie.localized_title}</p>
                                    </div>
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </AppLayout>
    );
}