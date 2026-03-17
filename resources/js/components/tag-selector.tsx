import { useState, useRef, useEffect } from 'react';
import { X, Plus, Tag } from 'lucide-react';
import { TagShort } from '@/types/tag';
import { CreateTagModal } from './create-tag-modal';

interface TagSelectorProps {
    allTags: TagShort[];
    selectedIds: number[];
    onChange: (ids: number[]) => void;
}

export function TagSelector({ allTags, selectedIds, onChange }: TagSelectorProps) {
    const [search, setSearch] = useState('');
    const [isOpen, setIsOpen] = useState(false);
    const [tags, setTags] = useState<TagShort[]>(allTags);
    const [modalOpen, setModalOpen] = useState(false);
    const inputRef = useRef<HTMLInputElement>(null);
    const dropdownRef = useRef<HTMLDivElement>(null);
 
    const selectedTags = tags.filter(t => selectedIds.includes(t.id));
    const filtered = tags.filter(t =>
        !selectedIds.includes(t.id) &&
        t.localized_name.toLowerCase().includes(search.toLowerCase())
    );
 
    useEffect(() => {
        const handler = (e: MouseEvent) => {
            if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
                setIsOpen(false);
            }
        };
        document.addEventListener('mousedown', handler);
        return () => document.removeEventListener('mousedown', handler);
    }, []);
 
    const select = (tag: TagShort) => {
        onChange([...selectedIds, tag.id]);
        setSearch('');
        inputRef.current?.focus();
    };
 
    const remove = (id: number) => {
        onChange(selectedIds.filter(i => i !== id));
    };
 
    const handleCreated = (tag: TagShort) => {
        console.log('created tag:', tag);
        setTags(prev => [...prev, tag]);
        onChange([...selectedIds, tag.id]);
    };
 
    return (
        <>
            {modalOpen && (
                <CreateTagModal
                    onClose={() => setModalOpen(false)}
                    onCreated={handleCreated}
                />
            )}
 
            <div className="flex gap-2 items-start">
                <div ref={dropdownRef} className="relative flex-1">
                    <div
                        className="min-h-10 flex flex-wrap gap-1.5 p-2 border rounded-lg bg-white cursor-text"
                        onClick={() => { setIsOpen(true); inputRef.current?.focus(); }}
                    >
                        {selectedTags.map(tag => (
                            <span
                                key={tag.id}
                                className="flex items-center gap-1 px-2 py-0.5 bg-gray-900 text-white rounded-full text-sm"
                            >
                                {tag.localized_name}
                                <button
                                    type="button"
                                    onClick={(e) => { e.stopPropagation(); remove(tag.id); }}
                                    className="hover:text-red-300"
                                >
                                    <X size={12} />
                                </button>
                            </span>
                        ))}
                        <input
                            ref={inputRef}
                            value={search}
                            onChange={e => { setSearch(e.target.value); setIsOpen(true); }}
                            onFocus={() => setIsOpen(true)}
                            placeholder={selectedIds.length === 0 ? 'Search tags...' : ''}
                            className="flex-1 min-w-24 outline-none text-sm bg-transparent"
                        />
                    </div>
 
                    {isOpen && (
                        <div className="absolute z-50 mt-1 w-full bg-white border rounded-lg shadow-lg max-h-52 overflow-y-auto">
                            {filtered.length === 0 && (
                                <p className="p-3 text-sm text-gray-400">No tags found</p>
                            )}
                            {filtered.map(tag => (
                                <button
                                    key={tag.id}
                                    type="button"
                                    onClick={() => select(tag)}
                                    className="w-full flex items-center gap-2 px-3 py-2 text-sm hover:bg-gray-50 text-left"
                                >
                                    <Tag size={12} className="text-gray-400" />
                                    {tag.localized_name}
                                </button>
                            ))}
                        </div>
                    )}
                </div>
 
                <button
                    type="button"
                    onClick={() => setModalOpen(true)}
                    className="mt-0.5 p-2 rounded-lg border border-dashed text-gray-400 hover:text-gray-700 hover:border-gray-400 transition-colors"
                    title="Create new tag"
                >
                    <Plus size={18} />
                </button>
            </div>
        </>
    );
}