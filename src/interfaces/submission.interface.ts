import type { SubmissionFile } from "@/interfaces/learning.interface";
import type { UserSummary } from "@/interfaces/user.interface";
import type { SubmissionStatus } from "@/types/course.types";

/** Entrega de un examen escrito, como la ve el docente (`EntregaDocente`). */
export interface TeacherSubmission {
    id: string;
    leccion_id: string;
    leccion_titulo: string;
    estudiante: UserSummary;
    /** Número de la entrega de este estudiante en este examen (1, 2...). */
    intento: number;
    texto: string;
    estado: SubmissionStatus;
    comentario: string;
    revisado_por: string | null;
    fecha_entrega: string;
    fecha_revision: string | null;
    archivos: SubmissionFile[];
}

export interface ReviewPayload {
    aprobada: boolean;
    comentario: string;
}
