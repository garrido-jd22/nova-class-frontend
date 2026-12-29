import type { MessageResponse } from "@/interfaces/user.interface";
import { apiRequest } from "@/lib/services/api.service";

/** Pide el correo con el enlace para restablecer la contraseña. */
export function requestPasswordReset(correo: string): Promise<MessageResponse> {
    return apiRequest<MessageResponse>(
        "/autenticacion/recuperar-contrasena",
        { method: "POST", body: JSON.stringify({ correo }) },
        false
    );
}

/** Cambia la contraseña con el token del enlace. */
export function resetPassword(token: string, contrasena: string): Promise<MessageResponse> {
    return apiRequest<MessageResponse>(
        "/autenticacion/restablecer-contrasena",
        { method: "POST", body: JSON.stringify({ token, contrasena }) },
        false
    );
}
