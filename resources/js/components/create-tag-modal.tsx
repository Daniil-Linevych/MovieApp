import { useState } from 'react';
import { X } from 'lucide-react';
import axios from 'axios';
import { TagShort } from '@/types/tag';
 
interface CreateModalProps {
    onClose: () => void;
    onCreated: (tag: TagShort) => void;
}
 
export function CreateTagModal({ onClose, onCreated }: CreateModalProps) {
    const [form, setForm] = useState({ name_en: '', name_uk: '', slug: '' });
    const [saving, setSaving] = useState(false);
    const [errors, setErrors] = useState<Record<string, string>>({});
 
    const handleSubmit = async () => {
        setSaving(true);
        setErrors({});
        try {
            const res = await axios.post('/admin/tags/quick-store', form);
            onCreated(res.data);
            onClose();
        } catch (err: any) {
            if (err.response?.status === 422) {
                setErrors(err.response.data.errors ?? {});
            }
        } finally {
            setSaving(false);
        }
    };
 
    const handleNameEn = (val: string) => {
        setForm(f => ({
            ...f,
            name_en: val,
        }));
    };
 
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
            <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-6 space-y-4">
                <div className="flex items-center justify-between">
                    <h3 className="font-semibold text-gray-800">New Tag</h3>
                    <button type="button" onClick={onClose} className="text-gray-400 hover:text-gray-600">
                        <X size={18} />
                    </button>
                </div>
 
                <div className="space-y-3">
                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Name (EN)</label>
                        <input
                            autoFocus
                            value={form.name_en}
                            onChange={e => handleNameEn(e.target.value)}
                            className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-gray-300"
                            placeholder="Action"
                        />
                        {errors.name_en && <p className="text-red-500 text-xs mt-1">{errors.name_en}</p>}
                    </div>
 
                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Name (UK)</label>
                        <input
                            value={form.name_uk}
                            onChange={e => setForm(f => ({ ...f, name_uk: e.target.value }))}
                            className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-gray-300"
                            placeholder="Екшн"
                        />
                        {errors.name_uk && <p className="text-red-500 text-xs mt-1">{errors.name_uk}</p>}
                    </div>
 
                    <div>
                        <label className="text-sm font-medium text-gray-700 block mb-1">Slug</label>
                        <input
                            value={form.slug}
                            onChange={e => setForm(f => ({ ...f, slug: e.target.value }))}
                            className="w-full border rounded-lg px-3 py-1.5 text-sm outline-none focus:ring-2 focus:ring-gray-300 text-gray-500"
                            placeholder="action"
                        />
                        {errors.slug && <p className="text-red-500 text-xs mt-1">{errors.slug}</p>}
                    </div>
 
                    <div className="flex gap-2 pt-1">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 py-1.5 rounded-lg border text-sm text-gray-600 hover:bg-gray-50"
                        >
                            Cancel
                        </button>
                        <button
                            type="button"
                            disabled={saving}
                            onClick={handleSubmit}
                            className="flex-1 py-1.5 rounded-lg bg-gray-900 text-white text-sm hover:bg-gray-700 disabled:opacity-50"
                        >
                            {saving ? 'Saving...' : 'Create'}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}