/** URL base del backend FastAPI. Se define en .env.local (ver .env.example). */
export const API_URL = process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:8000";

/** Prefijo de versión de la API. */
export const API_PREFIX = "/v1";
