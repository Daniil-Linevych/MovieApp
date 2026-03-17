import { Trash2 } from "lucide-react";
import { Button } from "./ui/button";
import { router } from "@inertiajs/react";
import { useTranslation } from "@/hooks/use-translate";

type DeleteButtonProps = {
  entity: string
  url: string
}

export function DeleteButton({entity, url}:DeleteButtonProps){

    const {t} = useTranslation();

    const handleDelete = () => {
        if (!confirm(`Delete "${entity}"?`)) return;
        router.delete(url);
    };

    return <Button
                variant="destructive"
                size="sm"
                onClick={handleDelete}
                className="flex items-center gap-1"
            >
                <Trash2 size={14} /> {t('app.btn_delete')}
            </Button>
}