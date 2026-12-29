/** Validaciones de formularios de autenticación (las mismas reglas que el backend). */

export type FieldErrors<T> = Partial<Record<keyof T, string>>;

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
export const PASSWORD_MIN_LENGTH = 8;

export function validateEmail(value: string): string | undefined {
    if (!value.trim()) return "Escribe tu correo.";
    if (!EMAIL_PATTERN.test(value.trim())) return "Escribe un correo válido.";
}

export { validateNewPassword } from "./password";

export function validateRequired(value: string, message: string): string | undefined {
    if (!value.trim()) return message;
}

/** Devuelve true si no hay ningún error. */
export function isValid<T>(errors: FieldErrors<T>): boolean {
    return Object.values(errors).every((error) => !error);
}
