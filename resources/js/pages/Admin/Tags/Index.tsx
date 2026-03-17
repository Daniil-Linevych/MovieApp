import { Head, usePage, router } from '@inertiajs/react'; 
import AppLayout from '@/layouts/app-layout';
import Pagination from '@/components/ui/pagination';
import type { BreadcrumbItem } from '@/types';
import type {MetaObject } from '@/types/data';
import type { Tag } from '@/types/tag';
import { Trash2 } from 'lucide-react';
import { CreateButton } from '@/components/create-button';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Tags', href: '/admin/tags' },
];

export default function Index() {
  const { tags } = usePage<{ tags: { data: Tag[]; meta: MetaObject } }>().props;
  console.log(tags)

  const handleDelete = (id: number) => {
    if (!confirm('Are you sure you want to delete this tag?')) return;

    router.delete(`/admin/tags/${id}`, {
      preserveScroll: true,
      onSuccess: () => {
        console.log(`Tag ${id} deleted`);
      },
    });
  };

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Tags" />

      <CreateButton text={'New Tag'} href={'/admin/tags/create'}/>

      <div className="flex h-full flex-1 flex-col gap-4 overflow-x-auto rounded-xl p-4">
        <div className="rounded-xl border bg-white">
          <table className="w-full text-left">
            <thead className="border-b bg-gray-50">
              <tr>
                <th className="p-3">ID</th>
                <th className="p-3">Name (EN)</th>
                <th className="p-3">Name (UK)</th>
                <th className="p-3">Slug</th>
                <th className="p-3">Movies</th>
                <th className="p-3">Persons</th>
                <th className="p-3">Actions</th>
              </tr>
            </thead>
            <tbody>
              {tags.data.map((tag) => (
                <tr key={tag.id} className="border-b">
                  <td className="p-3">{tag.id}</td>
                  <td className="p-3">{tag.name_en}</td>
                  <td className="p-3">{tag.name_uk}</td>
                  <td className="p-3">{tag.slug}</td>
                  <td className="p-3">{tag.movies_count}</td>
                  <td className="p-3">{tag.persons_count}</td>
                  <td className="p-3">
                    <button
                      onClick={() => handleDelete(tag.id)}
                      className="flex items-center gap-1 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600"
                    >
                      <Trash2 size={14} />
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <Pagination links={tags.meta.links} />
      </div>
    </AppLayout>
  );
}