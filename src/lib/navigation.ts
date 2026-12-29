import { ROUTES } from "@/config/routes";

/** Acepta solo rutas internas para evitar redirecciones abiertas a otros sitios. */
export function safeNextPath(value: string | null | undefined): string {
    if (value && value.startsWith("/") && !value.startsWith("//")) return value;
    return ROUTES.dashboard;
}
