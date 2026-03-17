import { Head, useForm, usePage } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import type { Person, PersonFormData, PersonType } from '@/types/person';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { UserCircle2 } from 'lucide-react';
import { useRef, useState } from 'react';
import { PageData } from '@/types/data';
import { TagShort } from '@/types/tag';
import { TagSelector } from '@/components/tag-selector';


const PERSON_TYPES: { value: PersonType; label: string }[] = [
    { value: 'actor', label: 'Actor' },
    { value: 'director', label: 'Director' },
    { value: 'writer', label: 'Writer' },
    { value:'composer', label: 'Composer'}
];

export default function CreateEdit() {
    const { person, tags } = usePage<{ person?: PageData<Person>;
                                        tags?: {data:TagShort[]} }>().props;
    const personData = person?.data;
    const isEdit = !!person;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Persons', href: '/admin/persons' },
        {
            title: isEdit ? `Edit: ${personData!.name_en}` : 'Create',
            href: isEdit ? `/admin/persons/${personData!.id}/edit` : '/admin/persons/create',
        },
    ];

    const form = useForm<PersonFormData>({
        name_en: personData?.name_en ?? '',
        name_uk: personData?.name_uk ?? '',
        photo: null,
        type: personData?.type ?? 'actor',
        tag_ids: personData?.tags?.map(t => t.id) ?? [],
        ...(isEdit ? { _method: 'PUT' } : {}),
    });

    const fileInputRef = useRef<HTMLInputElement>(null);
    const [previewUrl, setPreviewUrl] = useState<string | null>(
        personData?.photo ? `${personData.photo}` : null,
    );

    const handlePhotoChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        form.setData('photo', file);
        if (file) {
            setPreviewUrl(URL.createObjectURL(file));
        }
    };

    const submit = (e: React.FormEvent) => {
        console.log(form.data)
        e.preventDefault();
        if (isEdit) {
            form.post(`/admin/persons/${personData!.id}`, { forceFormData: true });
        } else {
            form.post('/admin/persons', { forceFormData: true });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEdit ? `Edit ${personData!.name_en}` : 'Create Person'} />

            <div className="flex h-full flex-1 justify-center items-start p-8">
                <form onSubmit={submit} className="space-y-5 w-full max-w-lg bg-white border rounded-xl p-6">
                    <h2 className="text-lg font-semibold">
                        {isEdit ? 'Edit Person' : 'New Person'}
                    </h2>

                    <div className="flex flex-col items-center gap-3">
                        <div
                            onClick={() => fileInputRef.current?.click()}
                            className="w-24 h-24 rounded-full border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden hover:border-gray-400 transition-colors"
                        >
                            {previewUrl ? (
                                <img src={previewUrl} alt="preview" className="w-full h-full object-cover" />
                            ) : (
                                <UserCircle2 size={48} className="text-gray-300" />
                            )}
                        </div>
                        <button
                            type="button"
                            onClick={() => fileInputRef.current?.click()}
                            className="text-sm text-blue-500 hover:underline"
                        >
                            {previewUrl ? 'Change photo' : 'Upload photo'}
                        </button>
                        <input
                            ref={fileInputRef}
                            type="file"
                            accept="image/*"
                            className="hidden"
                            onChange={handlePhotoChange}
                        />
                        {form.errors.photo && (
                            <p className="text-red-500 text-sm">{form.errors.photo}</p>
                        )}
                    </div>

                    <div>
                        <Label className="text-sm font-medium mb-1 block">Type</Label>
                        <div className="flex gap-2">
                            {PERSON_TYPES.map(({ value, label }) => (
                                <button
                                    key={value}
                                    type="button"
                                    onClick={() => form.setData('type', value)}
                                    className={`flex-1 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                                        form.data.type === value
                                            ? 'bg-gray-900 text-white border-gray-900'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                        {form.errors.type && (
                            <p className="text-red-500 text-sm">{form.errors.type}</p>
                        )}
                    </div>
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Tags</Label>
                        <TagSelector
                            allTags={tags ? tags.data : []}
                            selectedIds={form.data.tag_ids}
                            onChange={(ids) => form.setData('tag_ids', ids)}
                        />
                        {form.errors.tag_ids && (
                            <p className="text-red-500 text-sm">{form.errors.tag_ids}</p>
                        )}
                    </div>
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Name (EN)</Label>
                        <Input
                            value={form.data.name_en}
                            onChange={(e) => form.setData('name_en', e.target.value)}
                            placeholder="John Doe"
                        />
                        {form.errors.name_en && (
                            <p className="text-red-500 text-sm">{form.errors.name_en}</p>
                        )}
                    </div>

                    <div>
                        <Label className="text-sm font-medium mb-1 block">Name (UK)</Label>
                        <Input
                            value={form.data.name_uk}
                            onChange={(e) => form.setData('name_uk', e.target.value)}
                            placeholder="Джон Доу"
                        />
                        {form.errors.name_uk && (
                            <p className="text-red-500 text-sm">{form.errors.name_uk}</p>
                        )}
                    </div>

                    <Button type="submit" className="w-full" disabled={form.processing}>
                        {form.processing ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Person'}
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}