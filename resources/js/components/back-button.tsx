import { ArrowLeft } from "lucide-react";
import { Link } from "@inertiajs/react";
import { Button } from "./ui/button";

type BackButtonProps = {
  href: string
}

export function BackButton({href}:BackButtonProps){

    return <Link href={href}>
                    <Button variant="ghost" size="sm" className="flex items-center gap-1">
                        <ArrowLeft size={14} /> Back
                    </Button>
            </Link>
}