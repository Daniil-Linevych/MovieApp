import { usePage, Link } from '@inertiajs/react';
import { LanguageSwitcher } from '@/components/language-switcher';
import { Film } from 'lucide-react';
import { LoginRegisterGroup } from '@/components/ui/login-register-group';

interface PublicLayoutProps {
    children: React.ReactNode;
    title?: string;
}

export default function PublicLayout({ children, title }: PublicLayoutProps) {
    const { locale } = usePage<{ locale: string; auth: { user: any } }>().props;

    return (
        <div className="min-h-screen bg-gray-50">

            <header className="bg-white border-b sticky top-0 z-10">
                <div className="max-w-5xl mx-auto px-4 h-14 flex items-center justify-between">
                    <Link href={`/${locale}/movies`} className="flex items-center gap-2 font-semibold text-gray-900">
                        <Film size={20} />
                        MovieApp
                    </Link>

                    <div className="flex items-center gap-4">
                        <LanguageSwitcher />

                        <LoginRegisterGroup/>                        
                    </div>
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 py-8">
                {children}
            </main>
        </div>
    );
}