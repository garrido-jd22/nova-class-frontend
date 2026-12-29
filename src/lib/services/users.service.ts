import type { UpdateUserPayload, User, UserPage } from "@/interfaces/user.interface";
import { apiRequest } from "@/lib/services/api.service";
import type { UserRole } from "@/types/user.types";

export interface UserListParams {
    page: number;
    pageSize: number;
    role?: UserRole | "";
    search?: string;
}

/** Listado paginado de usuarios (solo administrador). */
export function listUsers({ page, pageSize, role, search }: UserListParams): Promise<UserPage> {
    const params = new URLSearchParams({ pagina: String(page), tamano_pagina: String(pageSize) });
    if (role) params.set("rol", role);
    if (search?.trim()) params.set("busqueda", search.trim());
    return apiRequest<UserPage>(`/usuarios?${params}`);
}

export function updateUser(id: string, payload: UpdateUserPayload): Promise<User> {
    return apiRequest<User>(`/usuarios/${id}`, { method: "PATCH", body: JSON.stringify(payload) });
}
