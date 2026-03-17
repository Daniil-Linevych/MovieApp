import type { ReactNode } from 'react';
import {PageProps} from '@inertiajs/core'
import type { BreadcrumbItem } from '@/types/navigation';

export type AppLayoutProps = {
    children: ReactNode;
    breadcrumbs?: BreadcrumbItem[];
};

export type AppVariant = 'header' | 'sidebar';

export type AuthLayoutProps = {
    children?: ReactNode;
    name?: string;
    title?: string;
    description?: string;
};

export interface SharedProps extends PageProps {
  name: string;
  auth: {
    user: { id: number; name: string; email: string };
  };  
  locale: string;
  locales: Record<string, { name: string; native: string }>;
  localizedUrls: Record<string, string>;
  translations: Record<string, Record<string, string>>
  
}


