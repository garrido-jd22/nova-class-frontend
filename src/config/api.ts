/**
 * URL base del backend FastAPI vista desde el navegador (ver .env.example).
 * - Local: http://localhost:8000 (directo al backend).
 * - Producción en Vercel: "/api". Vercel reenvía /api/* al backend de Render (rewrite en
 *   next.config.ts), así las cookies de sesión quedan en el dominio del frontend.
 */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/**
 * URL del backend para el código que corre en el servidor (Server Components y proxy.ts).
 * El servidor no puede usar una ruta relativa como "/api": llama directo a Render.
 */
export const SERVER_API_URL =
    process.env.BACKEND_URL ?? (API_URL.startsWith("http") ? API_URL : "http://localhost:8000");

/** Prefijo de versión de la API. */
export const API_PREFIX = "/v1";
