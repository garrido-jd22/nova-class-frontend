import type { Classroom } from "@/interfaces/learning.interface";
import type { ReviewPayload, TeacherSubmission } from "@/interfaces/submission.interface";
import { apiDownload, apiRequest } from "@/lib/services/api.service";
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

/** Descarga un archivo privado de una entrega y lo guarda con su nombre original. */
export async function downloadSubmissionFile(fileId: string, fileName: string): Promise<void> {
    const blob = await apiDownload(`/entregas/archivos/${fileId}`);
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = fileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}
