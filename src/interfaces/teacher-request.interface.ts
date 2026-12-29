import type { UserSummary } from "@/interfaces/user.interface";
import type { TeacherRequestStatus } from "@/types/teacher-request.types";

/** Solicitud para obtener el rol docente (`SolicitudDocenteRespuesta`). */
export interface TeacherRequest {
    id: string;
    motivo: string;
    estado: TeacherRequestStatus;
    respuesta: string | null;
    revisada_en: string | null;
    fecha_creacion: string;
}

/** Vista del administrador: incluye quién la pidió. */
export interface AdminTeacherRequest extends TeacherRequest {
    usuario: UserSummary;
}

export interface TeacherRequestPage {
    elementos: AdminTeacherRequest[];
    total: number;
    pagina: number;
    tamano_pagina: number;
}
