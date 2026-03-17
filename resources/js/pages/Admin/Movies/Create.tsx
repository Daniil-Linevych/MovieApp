import { Head, useForm, usePage, router } from '@inertiajs/react';
import AppLayout from '@/layouts/app-layout';
import type { BreadcrumbItem } from '@/types';
import { Movie, MovieFormData, MovieScreenshot } from '@/types/movie';
import { Label } from '@radix-ui/react-label';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Film, X, Upload } from 'lucide-react';
import { useRef, useState } from 'react';
import { PageData } from '@/types/data';
import { TagShort } from '@/types/tag';
import { TagSelector } from '@/components/tag-selector';
import { Person } from '@/types/person';

interface ScreenshotPreview {
    file: File;
    previewUrl: string;
}

export default function CreateEdit() {
    const { movie, tags, persons } = usePage<{
        movie?: PageData<Movie>;
        tags?: { data: TagShort[] };
        persons?: { data: Person[] };
    }>().props;

    const movieData = movie?.data;
    const isEdit = !!movie;

    const breadcrumbs: BreadcrumbItem[] = [
        { title: 'Movies', href: '/admin/movies' },
        {
            title: isEdit ? `Edit: ${movieData!.title_en}` : 'Create',
            href: isEdit ? `/admin/movies/${movieData!.id}/edit` : '/admin/movies/create',
        },
    ];

    const form = useForm<MovieFormData>({
        title_en: movieData?.title_en ?? '',
        title_uk: movieData?.title_uk ?? '',
        description_en: movieData?.description_en ?? '',
        description_uk: movieData?.description_uk ?? '',
        poster: null,
        youtube_trailer_id: movieData?.youtube_trailer_id ?? '',
        release_year: movieData?.release_year?.toString() ?? '',
        status: movieData?.status ?? true,
        watch_start: movieData?.watch_start ?? '',
        watch_end: movieData?.watch_end ?? '',
        tag_ids: movieData?.tags?.map(t => t.id) ?? [],
        person_ids: movieData?.persons?.map(p => p.id) ?? [],
        screenshots: [],
        ...(isEdit ? { _method: 'PUT' } : {}),
    });

    const posterInputRef = useRef<HTMLInputElement>(null);
    const screenshotsInputRef = useRef<HTMLInputElement>(null);
    const [posterPreview, setPosterPreview] = useState<string | null>(movieData?.poster ?? null);
    const [screenshotPreviews, setScreenshotPreviews] = useState<ScreenshotPreview[]>([]);

    const handlePosterChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0] ?? null;
        form.setData('poster', file);
        if (file) setPosterPreview(URL.createObjectURL(file));
    };

    const handleScreenshotsChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const files = Array.from(e.target.files ?? []);
        if (!files.length) return;
        const newPreviews = files.map(file => ({ file, previewUrl: URL.createObjectURL(file) }));
        setScreenshotPreviews(prev => [...prev, ...newPreviews]);
        form.setData('screenshots', [...form.data.screenshots, ...files]);
        e.target.value = '';
    };

    const removeNewScreenshot = (index: number) => {
        setScreenshotPreviews(prev => prev.filter((_, i) => i !== index));
        form.setData('screenshots', form.data.screenshots.filter((_: File, i: number) => i !== index));
    };

    const deleteExistingScreenshot = (screenshotId: number) => {
        if (!confirm('Delete this screenshot?')) return;
        router.delete(`/admin/movies/${movieData!.id}/screenshots/${screenshotId}`, { preserveScroll: true });
    };

    const submit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isEdit) {
            form.post(`/admin/movies/${movieData!.id}`, { forceFormData: true });
        } else {
            form.post('/admin/movies', { forceFormData: true });
        }
    };

    return (
        <AppLayout breadcrumbs={breadcrumbs}>
            <Head title={isEdit ? `Edit ${movieData!.title_en}` : 'Create Movie'} />

            <div className="flex h-full flex-1 justify-center items-start p-8">
                <form onSubmit={submit} className="space-y-5 w-full max-w-2xl bg-white border rounded-xl p-6">
                    <h2 className="text-lg font-semibold">
                        {isEdit ? 'Edit Movie' : 'New Movie'}
                    </h2>

                    {/* Poster */}
                    <div className="flex flex-col items-center gap-3">
                        <div
                            onClick={() => posterInputRef.current?.click()}
                            className="w-32 h-44 rounded-lg border-2 border-dashed border-gray-300 flex items-center justify-center cursor-pointer overflow-hidden hover:border-gray-400 transition-colors"
                        >
                            {posterPreview ? (
                                <img src={posterPreview} alt="poster" className="w-full h-full object-cover" />
                            ) : (
                                <Film size={40} className="text-gray-300" />
                            )}
                        </div>
                        <button type="button" onClick={() => posterInputRef.current?.click()} className="text-sm text-blue-500 hover:underline">
                            {posterPreview ? 'Change poster' : 'Upload poster'}
                        </button>
                        <input ref={posterInputRef} type="file" accept="image/*" className="hidden" onChange={handlePosterChange} />
                        {form.errors.poster && <p className="text-red-500 text-sm">{form.errors.poster}</p>}
                    </div>

                    {/* Status */}
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Status</Label>
                        <div className="flex gap-2">
                            {[{ value: true, label: 'Visible' }, { value: false, label: 'Hidden' }].map(({ value, label }) => (
                                <button
                                    key={label}
                                    type="button"
                                    onClick={() => form.setData('status', value)}
                                    className={`flex-1 py-1.5 rounded-lg border text-sm font-medium transition-colors ${
                                        form.data.status === value
                                            ? 'bg-gray-900 text-white border-gray-900'
                                            : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                    }`}
                                >
                                    {label}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Titles */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Title (EN)</Label>
                            <Input value={form.data.title_en} onChange={e => form.setData('title_en', e.target.value)} placeholder="Inception" />
                            {form.errors.title_en && <p className="text-red-500 text-sm">{form.errors.title_en}</p>}
                        </div>
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Title (UK)</Label>
                            <Input value={form.data.title_uk} onChange={e => form.setData('title_uk', e.target.value)} placeholder="Початок" />
                            {form.errors.title_uk && <p className="text-red-500 text-sm">{form.errors.title_uk}</p>}
                        </div>
                    </div>

                    {/* Descriptions */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Description (EN)</Label>
                            <textarea
                                value={form.data.description_en}
                                onChange={e => form.setData('description_en', e.target.value)}
                                rows={4}
                                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 resize-none"
                                placeholder="A thief who steals..."
                            />
                            {form.errors.description_en && <p className="text-red-500 text-sm">{form.errors.description_en}</p>}
                        </div>
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Description (UK)</Label>
                            <textarea
                                value={form.data.description_uk}
                                onChange={e => form.setData('description_uk', e.target.value)}
                                rows={4}
                                className="w-full border rounded-lg px-3 py-2 text-sm outline-none focus:ring-2 focus:ring-gray-300 resize-none"
                                placeholder="Злодій, який краде..."
                            />
                            {form.errors.description_uk && <p className="text-red-500 text-sm">{form.errors.description_uk}</p>}
                        </div>
                    </div>

                    {/* Year + Trailer */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Release Year</Label>
                            <Input value={form.data.release_year} onChange={e => form.setData('release_year', e.target.value)} placeholder="2010" type="number" />
                            {form.errors.release_year && <p className="text-red-500 text-sm">{form.errors.release_year}</p>}
                        </div>
                        <div>
                            <Label className="text-sm font-medium mb-1 block">YouTube Trailer ID</Label>
                            <Input value={form.data.youtube_trailer_id} onChange={e => form.setData('youtube_trailer_id', e.target.value)} placeholder="YoHD9XEInc0" />
                            {form.errors.youtube_trailer_id && <p className="text-red-500 text-sm">{form.errors.youtube_trailer_id}</p>}
                        </div>
                    </div>

                    {/* Watch dates */}
                    <div className="grid grid-cols-2 gap-4">
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Watch Start</Label>
                            <Input type='datetime-local' value={form.data.watch_start} onChange={e => form.setData('watch_start', e.target.value)} />
                            {form.errors.watch_start && <p className="text-red-500 text-sm">{form.errors.watch_start}</p>}
                        </div>
                        <div>
                            <Label className="text-sm font-medium mb-1 block">Watch End</Label>
                            <Input type='datetime-local' value={form.data.watch_end} onChange={e => form.setData('watch_end', e.target.value)} />
                            {form.errors.watch_end && <p className="text-red-500 text-sm">{form.errors.watch_end}</p>}
                        </div>
                    </div>

                    {/* Tags */}
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Tags</Label>
                        <TagSelector
                            allTags={tags?.data ?? []}
                            selectedIds={form.data.tag_ids}
                            onChange={ids => form.setData('tag_ids', ids)}
                        />
                        {form.errors.tag_ids && <p className="text-red-500 text-sm">{form.errors.tag_ids}</p>}
                    </div>

                    {/* Persons */}
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Persons</Label>
                        <div className="flex flex-wrap gap-2 p-2 border rounded-lg min-h-10">
                            {persons?.data.map(person => {
                                const selected = form.data.person_ids.includes(person.id);
                                return (
                                    <button
                                        key={person.id}
                                        type="button"
                                        onClick={() => {
                                            const ids = selected
                                                ? form.data.person_ids.filter(id => id !== person.id)
                                                : [...form.data.person_ids, person.id];
                                            form.setData('person_ids', ids);
                                        }}
                                        className={`flex items-center gap-1.5 px-2 py-1 rounded-full text-xs font-medium border transition-colors ${
                                            selected
                                                ? 'bg-gray-900 text-white border-gray-900'
                                                : 'bg-white text-gray-600 border-gray-200 hover:border-gray-400'
                                        }`}
                                    >
                                        {person.name_en}
                                        <span className="opacity-60">{person.type}</span>
                                    </button>
                                );
                            })}
                        </div>
                        {form.errors.person_ids && <p className="text-red-500 text-sm">{form.errors.person_ids}</p>}
                    </div>

                    {/* Screenshots */}
                    <div>
                        <Label className="text-sm font-medium mb-1 block">Screenshots</Label>
                        <div className="grid grid-cols-3 gap-2">

                            {/* Existing screenshots (edit mode only) */}
                            {movieData?.screenshots?.map((screenshot: MovieScreenshot) => (
                                <div key={screenshot.id} className="relative group rounded-lg overflow-hidden border aspect-video bg-gray-50">
                                    <img src={`/storage/${screenshot.path}`} alt="" className="w-full h-full object-cover" />
                                    <button
                                        type="button"
                                        onClick={() => deleteExistingScreenshot(screenshot.id)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}

                            {/* New screenshot previews */}
                            {screenshotPreviews.map((preview, index) => (
                                <div key={index} className="relative group rounded-lg overflow-hidden border aspect-video bg-gray-50">
                                    <img src={preview.previewUrl} alt="" className="w-full h-full object-cover" />
                                    <div className="absolute top-1 left-1 bg-blue-500 text-white text-xs px-1.5 py-0.5 rounded">New</div>
                                    <button
                                        type="button"
                                        onClick={() => removeNewScreenshot(index)}
                                        className="absolute top-1 right-1 bg-red-500 text-white rounded-full w-5 h-5 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
                                    >
                                        <X size={12} />
                                    </button>
                                </div>
                            ))}

                            {/* Upload button */}
                            <button
                                type="button"
                                onClick={() => screenshotsInputRef.current?.click()}
                                className="aspect-video rounded-lg border-2 border-dashed border-gray-300 flex flex-col items-center justify-center gap-1 hover:border-gray-400 transition-colors text-gray-400 hover:text-gray-600"
                            >
                                <Upload size={20} />
                                <span className="text-xs">Add</span>
                            </button>
                        </div>

                        <input
                            ref={screenshotsInputRef}
                            type="file"
                            accept="image/*"
                            multiple
                            className="hidden"
                            onChange={handleScreenshotsChange}
                        />
                        {form.errors.screenshots && <p className="text-red-500 text-sm">{form.errors.screenshots}</p>}
                    </div>

                    <Button type="submit" className="w-full" disabled={form.processing}>
                        {form.processing ? 'Saving...' : isEdit ? 'Save Changes' : 'Create Movie'}
                    </Button>
                </form>
            </div>
        </AppLayout>
    );
}