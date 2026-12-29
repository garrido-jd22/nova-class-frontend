/** Forma uniforme de los errores que devuelve el backend (ver exceptions/ en FastAPI). */
export interface ApiErrorBody {
    codigo: string;
    mensaje: string;
    detalles?: unknown;
}
