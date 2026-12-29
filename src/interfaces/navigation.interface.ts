import type { LucideIcon } from "lucide-react";
import type { UserRole } from "@/types/user.types";

/** Enlace de la navegación principal (header, menú mobile y footer). */
export interface NavItem {
    label: string;
    href: string;
}

/** Enlace del menú de la plataforma, visible solo para ciertos roles. */
export interface PlatformNavItem extends NavItem {
    icon: LucideIcon;
    roles: readonly UserRole[];
}
