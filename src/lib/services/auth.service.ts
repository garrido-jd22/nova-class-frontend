import type {
    LoginPayload,
    OtpChallenge,
    OtpResendResponse,
    PendingRegistration,
    RegisterPayload,
    SessionResponse,
} from "@/interfaces/user.interface";
import { apiRequest } from "@/lib/services/api.service";

const post = (body: unknown): RequestInit => ({ method: "POST", body: JSON.stringify(body) });

/**
 * Inicia sesión. El backend deja la sesión en cookies httpOnly.
 * Si la cuenta quedó bloqueada por intentos fallidos, devuelve el desafío OTP en lugar de la sesión.
 */
export function login(payload: LoginPayload): Promise<SessionResponse | OtpChallenge> {
    return apiRequest<SessionResponse | OtpChallenge>("/autenticacion/iniciar-sesion", post(payload), false);
}

export function isOtpChallenge(response: SessionResponse | OtpChallenge): response is OtpChallenge {
    return "requiere_otp" in response && response.requiere_otp === true;
}

/** Valida el código del correo, desbloquea la cuenta e inicia la sesión. */
export function verifyOtp(challengeId: string, code: string): Promise<SessionResponse> {
    return apiRequest<SessionResponse>("/autenticacion/otp/verificar", post({ id_desafio: challengeId, codigo: code }), false);
}

export function resendOtp(challengeId: string): Promise<OtpResendResponse> {
    return apiRequest<OtpResendResponse>("/autenticacion/otp/reenviar", post({ id_desafio: challengeId }), false);
}

/** Paso 1 del registro: envía el código al correo. La cuenta aún no existe. */
export function register(payload: RegisterPayload): Promise<PendingRegistration> {
    return apiRequest<PendingRegistration>("/autenticacion/registro", post(payload), false);
}

/** Paso 2: valida el código, crea la cuenta e inicia la sesión. */
export function confirmRegistration(registrationId: string, code: string): Promise<SessionResponse> {
    return apiRequest<SessionResponse>("/autenticacion/registro/confirmar", post({ id_registro: registrationId, codigo: code }), false);
}

export function resendRegistrationCode(registrationId: string): Promise<OtpResendResponse> {
    return apiRequest<OtpResendResponse>("/autenticacion/registro/reenviar", post({ id_registro: registrationId }), false);
}

export function logout(): Promise<void> {
    return apiRequest<void>("/autenticacion/cerrar-sesion", { method: "POST" }, false);
}
