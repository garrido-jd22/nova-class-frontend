"use server";

import { cookies } from "next/headers";
import { ACCESS_COOKIE, REFRESH_COOKIE } from "@/config/session";

/**
 * Borra las cookies de sesión desde el servidor de Next.
 * Respaldo del cierre de sesión: si el backend no respondió, la persona sale igual
 * y el proxy ya no la devuelve al panel.
 */
export async function clearSessionCookies(): Promise<void> {
    const store = await cookies();
    store.delete(ACCESS_COOKIE);
    store.delete(REFRESH_COOKIE);
}
