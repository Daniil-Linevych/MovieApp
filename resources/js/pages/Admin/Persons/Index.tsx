import { Head, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import Pagination from '@/components/ui/pagination';
import type { BreadcrumbItem } from '@/types';
import type { MetaObject } from '@/types/data';
import { UserCircle2 } from 'lucide-react';
import { CreateButton } from '@/components/create-button';
import { DeleteButton } from '@/components/delete-button';
import { ViewButton } from '@/components/view-button';
import { Person } from '@/types/person';
 
const breadcrumbs: BreadcrumbItem[] = [
    { title: 'Persons', href: '/admin/persons' },
];
 
export default function Index() {
    const { persons } = usePage<{ persons: { data: Person[]; meta: MetaObject } }>().props;
 
    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title="Persons" />
            <CreateButton text="New Person" href="/admin/persons/create" />
 
            <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
                <div className="rounded-xl border bg-white">
                    <table className="w-full text-left">
                        <thead className="border-b bg-gray-50">
                            <tr>
                                <th className="p-3">ID</th>
                                <th className="p-3">Photo</th>
                                <th className="p-3">Name (EN)</th>
                                <th className="p-3">Name (UK)</th>
                                <th className="p-3">Type</th>
                                <th className="p-3">Actions</th>
                            </tr>
                        </thead>
                        <tbody>
                            {persons.data.map((person) => (
                                <tr key={person.id} className="border-b hover:bg-gray-50 transition-colors">
                                    <td className="p-3 text-gray-500">{person.id}</td>
                                    <td className="p-3">
                                        {person.photo ? (
                                            <img
                                                src={`${person.photo}`}
                                                alt={person.name_en}
                                                className="w-9 h-9 rounded-full object-cover border"
                                            />
                                        ) : (
                                            <UserCircle2 size={36} className="text-gray-300" />
                                        )}
                                    </td>
                                    <td className="p-3 font-medium">{person.name_en}</td>
                                    <td className="p-3 text-gray-600">{person.name_uk}</td>
                                    <td className="p-3">
                                        <span className={`px-2 py-0.5 rounded-full text-xs font-medium bg-gray-100 text-gray-600'}`}>
                                            {person.type}
                                        </span>
                                    </td>
                                    <td className="p-3">
                                        <div className="flex items-center gap-2">
                                            <ViewButton href={`/admin/persons/${person.id}`}/>
                                            <DeleteButton entity={`${person.localized_name}`} url={`/admin/persons/${person.id}`}/>
                                        </div>
                                    </td>
                                </tr>
                            ))}
                        </tbody>
                    </table>
                </div>
                <Pagination links={persons.meta.links} />
            </div>
        </AppLayout>
    );
}