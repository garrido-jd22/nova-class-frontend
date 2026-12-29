/** Reglas de contraseña (las mismas del backend) y nivel de seguridad para el medidor. */

export const PASSWORD_RULES = [
    { id: "length", label: "Mínimo 8 caracteres", test: (value: string) => value.length >= 8 },
    { id: "lower", label: "Una minúscula", test: (value: string) => /[a-záéíóúñ]/.test(value) },
    { id: "upper", label: "Una mayúscula", test: (value: string) => /[A-ZÁÉÍÓÚÑ]/.test(value) },
    { id: "number", label: "Un número", test: (value: string) => /\d/.test(value) },
    { id: "special", label: "Un carácter especial (!@#$…)", test: (value: string) => /[^\w\s]|_/.test(value) },
] as const;

export type PasswordLevel = "mala" | "buena" | "excelente";

/** Mala: falta alguna regla. Buena: cumple todas. Excelente: además tiene 12 o más caracteres. */
export function passwordLevel(value: string): PasswordLevel {
    if (!PASSWORD_RULES.every((rule) => rule.test(value))) return "mala";
    return value.length >= 12 ? "excelente" : "buena";
}

export function validateNewPassword(value: string): string | undefined {
    if (passwordLevel(value) === "mala") {
        return "Usa al menos 8 caracteres, con mayúsculas, minúsculas, números y un carácter especial.";
    }
}
