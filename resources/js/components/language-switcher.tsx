import { usePage, Link } from '@inertiajs/react';
import { Languages } from 'lucide-react';
import { SharedProps } from '@/types';

export function LanguageSwitcher() {
    const { localizedUrls, locales, locale: currentLocale } = usePage<SharedProps>().props;

    return (
        <div className="flex items-center gap-1">
            <Languages size={15} className="text-gray-400 mr-1" />
            {Object.entries(locales).map(([code, data]) => (
                <a
                    key={code}
                    href={localizedUrls[code]}
                    className={`px-2 py-0.5 rounded text-sm font-medium transition-colors ${
                        code === currentLocale
                            ? 'bg-gray-900 text-white'
                            : 'text-gray-500 hover:text-gray-900'
                    }`}
                >
                    {code.toUpperCase()}
                </a>
            ))}
        </div>
    );
}