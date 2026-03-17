import { useTranslation } from "@/hooks/use-translate";
import { Link } from "@inertiajs/react";

export function LoginRegisterGroup() {
    const {t} = useTranslation()

    return (<div className="flex items-center gap-2">
                    <Link
                        href={`/login`}
                        className="text-sm text-gray-600 hover:text-gray-900"
                    >
                        {t('app.login')}
                    </Link>

                    <Link
                        href={`/register`}
                        className="text-sm px-3 py-1.5 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition-colors"
                    >
                        {t('app.register')}
                    </Link>
            </div>)
}