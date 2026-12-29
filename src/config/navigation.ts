import {
    BookOpenCheck,
    ClipboardCheck,
    Compass,
    GraduationCap,
    LayoutDashboard,
    Users,
} from "lucide-react";
import { ROUTES } from "@/config/routes";
import type { NavItem, PlatformNavItem } from "@/interfaces/navigation.interface";

/** Secciones de la landing (anclas dentro del home). */
export const NAV_ITEMS: readonly NavItem[] = [
    { label: "Cómo funciona", href: "/#como-funciona" },
    { label: "Para quién", href: "/#para-quien" },
];

/** Menú de la plataforma. Cada enlace declara qué roles lo ven. */
export const PLATFORM_NAV_ITEMS: readonly PlatformNavItem[] = [
    { label: "Panel", href: ROUTES.dashboard, icon: LayoutDashboard, roles: ["administrador", "docente", "estudiante", "padre"] },
    { label: "Catálogo", href: ROUTES.catalog, icon: Compass, roles: ["administrador", "docente", "estudiante", "padre"] },
    { label: "Mi aprendizaje", href: ROUTES.learning, icon: GraduationCap, roles: ["docente", "estudiante", "padre"] },
    { label: "Mis cursos", href: ROUTES.teacherCourses, icon: BookOpenCheck, roles: ["docente"] },
    { label: "Cursos", href: ROUTES.teacherCourses, icon: BookOpenCheck, roles: ["administrador"] },
    { label: "Solicitudes", href: ROUTES.adminRequests, icon: ClipboardCheck, roles: ["administrador"] },
    { label: "Usuarios", href: ROUTES.adminUsers, icon: Users, roles: ["administrador"] },
];
