import type { Classroom } from "@/interfaces/learning.interface";
import type { ReviewPayload, TeacherSubmission } from "@/interfaces/submission.interface";
import type { SignedFileUrl } from "@/interfaces/course.interface";
import { ApiError, apiRequest } from "@/lib/services/api.service";
import type { SubmissionStatus } from "@/types/course.types";

/** Exámenes escritos: entrega del estudiante, revisión del docente y descarga de archivos. */
export function submitExam(courseId: string, lessonId: string, text: string, files: File[]): Promise<Classroom> {
    const body = new FormData();
    body.append("texto", text);
    for (const file of files) body.append("archivos", file);
    return apiRequest<Classroom>(`/aprendizaje/cursos/${courseId}/lecciones/${lessonId}/entregas`, { method: "POST", body });
}

export const listSubmissions = (courseId: string, status?: SubmissionStatus) =>
    apiRequest<TeacherSubmission[]>(`/cursos/${courseId}/entregas${status ? `?estado=${status}` : ""}`);

export const reviewSubmission = (courseId: string, submissionId: string, payload: ReviewPayload) =>
    apiRequest<TeacherSubmission>(`/cursos/${courseId}/entregas/${submissionId}/revision`, {
        method: "POST",
        body: JSON.stringify(payload),
    });

/**
 * Descarga un archivo privado de una entrega y lo guarda con su nombre original. Primero se
 * pide una URL firmada (con la sesión) y luego se descarga sin cookies: así funciona igual
 * en local y con Cloudflare R2, que no acepta cookies de otro dominio.
 */
export async function downloadSubmissionFile(fileId: string, fileName: string): Promise<void> {
    const { url: signedUrl } = await apiRequest<SignedFileUrl>(`/entregas/archivos/${fileId}/url`);
    let response: Response;
    try {
        response = await fetch(signedUrl);
    } catch {
        throw new ApiError(0, "SIN_CONEXION", "No hay conexión con el servidor. Intenta de nuevo.");
    }
    if (!response.ok) throw new ApiError(response.status, "DESCARGA_FALLIDA", "No se pudo descargar el archivo.");
    const url = URL.createObjectURL(await response.blob());
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
