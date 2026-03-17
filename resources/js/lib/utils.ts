import { NavItem } from '@/types/navigation';
import { Languages } from 'lucide-react';
import type { InertiaLinkProps } from '@inertiajs/react';
import { clsx } from 'clsx';
import type { ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
    return twMerge(clsx(inputs));
}

export function toUrl(url: NonNullable<InertiaLinkProps['href']>): string {
    return typeof url === 'string' ? url : url.url;
}

export function buildLanguageNavItems(locales: Record<string, Record<string, string>>,
    localizedUrls: Record<string, string>): NavItem[] {

    return Object.entries(locales).map(([code, data])=>({
            title: data.native,
            href: localizedUrls[code],
            icon: Languages
    }))

}

