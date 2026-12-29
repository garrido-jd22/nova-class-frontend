import { API_PREFIX, API_URL } from "@/config/api";
import type { ApiErrorBody } from "@/interfaces/api.interface";

/** Error de la API con el código estable que envía el backend. */
export class ApiError extends Error {
    constructor(
        readonly status: number,
        readonly codigo: string,
        message: string,
        readonly detalles?: unknown
    ) {
        super(message);
        this.name = "ApiError";
    }
}

const REFRESH_PATH = "/autenticacion/renovar";

// Si varias peticiones reciben 401 a la vez, comparten una sola renovación.
let refreshInFlight: Promise<boolean> | null = null;

function refreshSession(): Promise<boolean> {
    refreshInFlight ??= fetch(`${API_URL}${API_PREFIX}${REFRESH_PATH}`, { method: "POST", credentials: "include" })
        .then((response) => response.ok)
        .catch(() => false)
        .finally(() => {
            refreshInFlight = null;
        });
    return refreshInFlight;
}

export async function toApiError(response: Response): Promise<ApiError> {
    const body = (await response.json().catch(() => null)) as ApiErrorBody | null;
    return new ApiError(
        response.status,
        body?.codigo ?? "ERROR_DESCONOCIDO",
        body?.mensaje ?? "No fue posible completar la solicitud.",
        body?.detalles
    );
}

/**
 * Cliente HTTP del navegador. Todos los servicios de dominio lo usan, así la URL,
 * las cookies de sesión, la renovación automática y los errores viven en un solo lugar.
 */
export async function apiRequest<T>(path: string, init: RequestInit = {}, retry = true): Promise<T> {
    let response: Response;
    try {
        response = await fetch(`${API_URL}${API_PREFIX}${path}`, {
            ...init,
            credentials: "include",
            // Con FormData (subida de archivos) el navegador pone el Content-Type con su boundary.
            headers: init.body instanceof FormData ? init.headers : { "Content-Type": "application/json", ...init.headers },
        });
    } catch {
        throw new ApiError(0, "SIN_CONEXION", "No hay conexión con el servidor. Intenta de nuevo.");
    }

    // El token de acceso dura poco: se renueva una vez y se repite la petición.
    if (response.status === 401 && retry && path !== REFRESH_PATH && (await refreshSession())) {
        return apiRequest<T>(path, init, false);
    }

    if (!response.ok) throw await toApiError(response);
    if (response.status === 204) return undefined as T;
    return (await response.json()) as T;
}

/** Descarga un archivo protegido (con la sesión y la misma renovación automática). */
export async function apiDownload(path: string, retry = true): Promise<Blob> {
    let response: Response;
    try {
        response = await fetch(`${API_URL}${API_PREFIX}${path}`, { credentials: "include" });
    } catch {
        throw new ApiError(0, "SIN_CONEXION", "No hay conexión con el servidor. Intenta de nuevo.");
    }
    if (response.status === 401 && retry && (await refreshSession())) return apiDownload(path, false);
    if (!response.ok) throw await toApiError(response);
    return response.blob();
}
