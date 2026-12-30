/**
 * ID de cliente OAuth de Google (tipo "Aplicación web"). No es secreto: Google lo muestra en
 * el navegador. Sin él, el botón de Google no aparece. Debe coincidir con GOOGLE_CLIENT_ID del backend.
 */
export const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID ?? "";

export const GOOGLE_SCRIPT_URL = "https://accounts.google.com/gsi/client";
