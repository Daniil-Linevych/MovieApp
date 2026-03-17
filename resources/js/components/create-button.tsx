import { Button } from "./ui/button";
import { Plus } from "lucide-react";
import { Link } from "@inertiajs/react";

type CreateButtonProps = {
  text: string
  href: string
}

export function CreateButton({ text, href }: CreateButtonProps) {

  return (
    <Button variant="link" asChild>
      <Link href={href} className="flex items-center gap-1 mt-2">
        <Plus size={16} />
        {text}
      </Link>
    </Button>
  )
}