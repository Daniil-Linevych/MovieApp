import { Pencil } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Button } from "./ui/button";
import { useTranslation } from "@/hooks/use-translate";

type EditButtonProps = {
  href: string
}

export function EditButton({href}:EditButtonProps){
    const {t} = useTranslation()

    return <Link href={href}>
                <Button variant="outline" size="sm" className="flex items-center gap-1">
                        <Pencil size={14} /> {t('app.btn_edit')}
                </Button>
            </Link>
}