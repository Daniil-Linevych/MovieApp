import { LayoutGrid, Clapperboard, BookUser, Tag} from 'lucide-react';
import { dashboard } from '@/routes';
import tags from '@/routes/admin/tags'
import persons from '@/routes/admin/persons';
import movies from '@/routes/admin/movies';
import { NavItem } from '@/types';

export const mainNavItems: NavItem[] = [
    {
        title: 'Dashboard',
        href: dashboard(),
        icon: LayoutGrid,
    },
    {
        title: 'Movies',
        href: movies.index().url,
        icon: Clapperboard,
    },
    {
        title: 'Persons',
        href: persons.index().url,
        icon: BookUser,
    },
    {
        title: 'Tags',
        href: tags.index().url,
        icon: Tag,
    },
];