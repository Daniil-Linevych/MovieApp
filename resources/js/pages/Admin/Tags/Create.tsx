import { Head, useForm } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import { BreadcrumbItem } from '@/types';
import { Tag, TagCreate } from '@/types/tag';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';

const breadcrumbs: BreadcrumbItem[] = [
  { title: 'Tags', href: '/admin/tags' },
  { title: 'Create', href: '/admin/tags/create' },
];

export default function Create() {
  const form = useForm<TagCreate>({
    name_en: '',
    name_uk: '',
    slug: '',
  })

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    form.post('/admin/tags')
  }

  return (
    <AppLayout breadcrumbs={breadcrumbs}>
      <Head title="Create Tag" />
      <div className='w-full h-full flex justify-center items-center'>
        <form onSubmit={submit} className="space-y-4 max-w-md">
            <div>
                <Label>Name (EN)</Label>
                <Input
                value={form.data.name_en}
                onChange={(e) => form.setData('name_en', e.target.value)}
                />
                {form.errors.name_en && <p className="text-red-500 text-sm">{form.errors.name_en}</p>}
            </div>

            <div>
                <Label>Name (UK)</Label>
                <Input
                value={form.data.name_uk}
                onChange={(e) => form.setData('name_uk', e.target.value)}
                />
                {form.errors.name_uk && <p className="text-red-500 text-sm">{form.errors.name_uk}</p>}
            </div>

            <div>
                <Label>Slug (optional)</Label>
                <Input
                value={form.data.slug}
                onChange={(e) => form.setData('slug', e.target.value)}
                />
                {form.errors.slug && <p className="text-red-500 text-sm">{form.errors.slug}</p>}
            </div>

            <Button type="submit" disabled={form.processing}>
                {form.processing ? 'Saving...' : 'Save Tag'}
            </Button>
            </form>
        </div>
    </AppLayout>
  );
}