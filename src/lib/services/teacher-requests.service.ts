import type { AdminTeacherRequest, TeacherRequest, TeacherRequestPage } from "@/interfaces/teacher-request.interface";
import { apiRequest } from "@/lib/services/api.service";
import type { TeacherRequestStatus } from "@/types/teacher-request.types";

/** Solicitud más reciente del usuario, o null. */
export function getMyTeacherRequest(): Promise<TeacherRequest | null> {
    return apiRequest<TeacherRequest | null>("/cuenta/solicitud-docente");
}

export function createTeacherRequest(motivo: string): Promise<TeacherRequest> {
    return apiRequest<TeacherRequest>("/cuenta/solicitud-docente", {
        method: "POST",
        body: JSON.stringify({ motivo }),
    });
}

/** Listado del administrador. */
export function listTeacherRequests(status: TeacherRequestStatus | "", page: number): Promise<TeacherRequestPage> {
    const params = new URLSearchParams({ pagina: String(page), tamano_pagina: "20" });
    if (status) params.set("estado", status);
    return apiRequest<TeacherRequestPage>(`/solicitudes-docente?${params}`);
}

export function resolveTeacherRequest(id: string, approve: boolean, respuesta: string): Promise<AdminTeacherRequest> {
    return apiRequest<AdminTeacherRequest>(`/solicitudes-docente/${id}/${approve ? "aprobar" : "rechazar"}`, {
        method: "POST",
        body: JSON.stringify({ respuesta: respuesta.trim() || null }),
    });
}
