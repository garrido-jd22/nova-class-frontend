/** Roles globales de la plataforma (iguales a los del backend). */
export type UserRole = "administrador" | "docente" | "estudiante" | "padre";
/** Roles que se eligen al registrarse; docente se solicita después. */
export type AccountType = Extract<UserRole, "estudiante" | "padre">;
