import "server-only";
import { cookies } from "next/headers";
import { API_PREFIX, SERVER_API_URL } from "@/config/api";
import { ACCESS_COOKIE } from "@/config/session";
import { ApiError, toApiError } from "@/lib/services/api.service";

/** Resultado de una lectura en el servidor: los datos o el error del backend, nunca una excepción. */
export type ServerResult<T> = { data: T; error: null } | { data: null; error: ApiError };

/**
 * Lee del backend desde un Server Component, con la cookie de sesión de la petición.
 * Así la página llega con los datos en el primer HTML, sin esperar a que el navegador
 * descargue el JavaScript y pida los datos después.
 */
export async function serverGet<T>(path: string, fallbackError: string): Promise<ServerResult<T>> {
    const token = (await cookies()).get(ACCESS_COOKIE)?.value;
    try {
        const response = await fetch(`${SERVER_API_URL}${API_PREFIX}${path}`, {
            headers: token ? { Cookie: `${ACCESS_COOKIE}=${token}` } : undefined,
            cache: "no-store",
        });
        if (!response.ok) return { data: null, error: await toApiError(response) };
        return { data: (await response.json()) as T, error: null };
    } catch {
        return { data: null, error: new ApiError(0, "SIN_CONEXION", fallbackError) };
    }
}
