import type { MyProfile, ProfilePayload } from "@/interfaces/profile.interface";
import { apiRequest } from "@/lib/services/api.service";
import type { ProfileImageKind } from "@/types/profile.types";

/** Perfil: el propio (datos, foto y portada) y el público de cada docente. */
export const getMyProfile = () => apiRequest<MyProfile>("/cuenta/perfil");
export const updateMyProfile = (payload: ProfilePayload) =>
    apiRequest<MyProfile>("/cuenta/perfil", { method: "PUT", body: JSON.stringify(payload) });

export function uploadProfileImage(kind: ProfileImageKind, file: File): Promise<MyProfile> {
    const body = new FormData();
    body.append("archivo", file);
    return apiRequest<MyProfile>(`/cuenta/perfil/${kind}`, { method: "PUT", body });
}
export const removeProfileImage = (kind: ProfileImageKind) =>
    apiRequest<MyProfile>(`/cuenta/perfil/${kind}`, { method: "DELETE" });

