import type { CourseDetail, LessonFileType, SignedFileUrl, UploadTicket } from "@/interfaces/course.interface";
import { ApiError, apiRequest } from "@/lib/services/api.service";

/**
 * Materiales PDF y videos de una lección. El archivo nunca pasa por el backend en producción:
 * 1) se pide una URL firmada, 2) el navegador la usa para subirlo directo a Cloudflare R2,
 * 3) se confirma y el backend revisa que llegó completo y que es del tipo indicado.
 * En local la URL apunta al propio backend, así el flujo es idéntico.
 */
const base = (courseId: string, lessonId: string) => `/cursos/${courseId}/lecciones/${lessonId}/archivos`;

export interface UploadRequest {
    tipo: LessonFileType;
    titulo: string;
    file: File;
}

export const requestLessonUpload = (courseId: string, lessonId: string, { tipo, titulo, file }: UploadRequest) =>
    apiRequest<UploadTicket>(base(courseId, lessonId), {
        method: "POST",
        body: JSON.stringify({ tipo, titulo, nombre: file.name, tipo_mime: file.type, tamano_bytes: file.size }),
    });

export const confirmLessonUpload = (courseId: string, lessonId: string, fileId: string) =>
    apiRequest<CourseDetail>(`${base(courseId, lessonId)}/${fileId}/confirmar`, { method: "POST" });

export const deleteLessonFile = (courseId: string, lessonId: string, fileId: string) =>
    apiRequest<CourseDetail>(`${base(courseId, lessonId)}/${fileId}`, { method: "DELETE" });

/** URL temporal para ver el archivo dentro de la plataforma. Se pide cada vez que se abre. */
export const getLessonFileUrl = (fileId: string) => apiRequest<SignedFileUrl>(`/archivos-leccion/${fileId}/url`);

/**
 * Sube el archivo a la URL firmada con PUT. Se usa XMLHttpRequest porque fetch todavía no
 * informa el progreso de subida. No lleva cookies: la firma de la URL es el permiso.
 */
export function uploadToStorage(
    ticket: UploadTicket,
    file: File,
    onProgress: (percent: number) => void,
    signal?: AbortSignal
): Promise<void> {
    return new Promise((resolve, reject) => {
        const request = new XMLHttpRequest();
        request.open(ticket.metodo, ticket.url_subida);
        for (const [name, value] of Object.entries(ticket.cabeceras)) request.setRequestHeader(name, value);
        request.upload.onprogress = (event) => {
            if (event.lengthComputable) onProgress(Math.round((event.loaded / event.total) * 100));
        };
        request.onload = () =>
            request.status >= 200 && request.status < 300
                ? resolve()
                : reject(new ApiError(request.status, "SUBIDA_FALLIDA", "No se pudo subir el archivo. Intenta de nuevo."));
        request.onerror = () =>
            reject(new ApiError(0, "SIN_CONEXION", "Se perdió la conexión mientras se subía el archivo."));
        request.onabort = () => reject(new DOMException("Subida cancelada", "AbortError"));
        signal?.addEventListener("abort", () => request.abort(), { once: true });
        request.send(file);
    });
}
