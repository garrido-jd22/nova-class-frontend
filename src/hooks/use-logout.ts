"use client";

import { useCallback, useState } from "react";
import { ROUTES } from "@/config/routes";
import { clearSessionCookies } from "@/lib/actions/session.actions";
import { logout } from "@/lib/services/auth.service";

/**
 * Cierra la sesión: el backend la revoca y borra las cookies; si no responde, Next las borra.
 * Luego hace una navegación completa para descartar las páginas guardadas del usuario anterior.
 */
export function useLogout() {
    const [pending, setPending] = useState(false);

    const handleLogout = useCallback(async () => {
        if (pending) return;
        setPending(true);
        try {
            await logout();
        } catch {
            // El backend no respondió: Next borra las cookies como respaldo.
            await clearSessionCookies().catch(() => undefined);
        }
        window.location.replace(ROUTES.login);
    }, [pending]);

    return { pending, handleLogout };
}
