import type { UserRole } from "@/types/user.types";

export const ROLE_LABELS: Record<UserRole, string> = {
    administrador: "Administrador",
    docente: "Docente",
    estudiante: "Estudiante",
    padre: "Padre o madre",
};

/** Cuentas que toman cursos (sin crear los suyos). Los padres usan la plataforma como estudiantes. */
export const LEARNER_ROLES: readonly UserRole[] = ["estudiante", "padre"];
export const isLearner = (role: UserRole) => LEARNER_ROLES.includes(role);

export const ROLE_OPTIONS: readonly { value: UserRole; label: string }[] = [
    { value: "estudiante", label: ROLE_LABELS.estudiante },
    { value: "padre", label: ROLE_LABELS.padre },
    { value: "docente", label: ROLE_LABELS.docente },
    { value: "administrador", label: ROLE_LABELS.administrador },
];
