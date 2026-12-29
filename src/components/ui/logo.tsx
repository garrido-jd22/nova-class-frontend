import Link from "next/link";
import { GraduationCap } from "lucide-react";
import { SITE } from "@/config/site";
import { ROUTES } from "@/config/routes";

/** Marca de NovaClass: icono y nombre, enlazada al inicio. */
export default function Logo() {
    return (
        <Link href={ROUTES.home} className="flex items-center gap-2.5 shrink-0" aria-label={`${SITE.name}, inicio`}>
            <span className="w-8 h-8 rounded-full flex items-center justify-center bg-primary text-primary-foreground">
                <GraduationCap aria-hidden="true" className="w-[18px] h-[18px]" strokeWidth={1.8} />
            </span>
            <span className="text-[17px] font-bold tracking-tight text-foreground">
                Nova<span className="text-primary">Class</span>
            </span>
        </Link>
    );
}
