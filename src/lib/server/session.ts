import "server-only";
import { cache } from "react";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { API_PREFIX, SERVER_API_URL } from "@/config/api";
import { ROUTES } from "@/config/routes";
import { ACCESS_COOKIE } from "@/config/session";
import type { User } from "@/interfaces/user.interface";
import type { UserRole } from "@/types/user.types";

/**
 * Capa de acceso a la sesión en el servidor. Reenvía la cookie de acceso al backend
 * y devuelve el usuario, o null si no hay sesión válida. `cache` evita repetir la
 * consulta cuando varios componentes la piden en la misma petición.
 */
export const getCurrentUser = cache(async (): Promise<User | null> => {
    const token = (await cookies()).get(ACCESS_COOKIE)?.value;
    if (!token) return null;

    try {
        const response = await fetch(`${SERVER_API_URL}${API_PREFIX}/cuenta/yo`, {
            headers: { Cookie: `${ACCESS_COOKIE}=${token}` },
            cache: "no-store",
        });
        return response.ok ? ((await response.json()) as User) : null;
    } catch {
        return null;
    }
});

/** Exige sesión (y opcionalmente un rol). Redirige si no se cumple. */
export async function requireUser(roles?: readonly UserRole[]): Promise<User> {
    const user = await getCurrentUser();
    if (!user) redirect(ROUTES.login);
    if (roles && !roles.includes(user.rol)) redirect(ROUTES.dashboard);
    return user;
}
