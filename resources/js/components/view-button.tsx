import { Eye } from "lucide-react";
import { Link } from "@inertiajs/react";
import { useTranslation } from "@/hooks/use-translate";

type ViewButtonProps = {
  href: string
}

export function ViewButton({href}:ViewButtonProps){
    const {t} = useTranslation();

    return <Link
                href={href}
                className="flex items-center gap-1 px-2 py-1 bg-gray-100 text-gray-700 rounded hover:bg-gray-200 text-sm"
            >
                <Eye size={14} />
                {t('app.btn_view')}
            </Link>
}