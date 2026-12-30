import "server-only";
import { cacheLife, cacheTag } from "next/cache";
import { API_PREFIX, SERVER_API_URL } from "@/config/api";
import { DEFAULT_PLATFORM_CONFIG } from "@/config/site";
import type { PlatformConfig } from "@/interfaces/platform.interface";

export const PLATFORM_CONFIG_TAG = "platform-config";

/**
 * Apariencia de la plataforma (color), en caché para todas las páginas.
 * Se invalida al guardar desde Mi perfil del administrador (`refreshPlatformConfig`).
 * Si el backend no responde se usan los valores de fábrica y se vuelve a intentar al minuto.
 */
export async function getPlatformConfig(): Promise<PlatformConfig> {
    "use cache";
    cacheTag(PLATFORM_CONFIG_TAG);
    try {
        const response = await fetch(`${SERVER_API_URL}${API_PREFIX}/configuracion`);
        if (!response.ok) throw new Error(String(response.status));
        cacheLife("hours");
        return (await response.json()) as PlatformConfig;
    } catch {
        // Sin backend (por ejemplo, durante el build en Vercel) se usan los valores de fábrica.
        // "minutes" se revalida al minuto pero sigue siendo prerenderizable; "seconds" convertía
        // la página en dinámica y rompía el build de /_not-found.
        cacheLife("minutes");
        return DEFAULT_PLATFORM_CONFIG;
    }
}
