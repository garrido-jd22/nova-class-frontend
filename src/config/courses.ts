import type { CourseAudience, CourseRole, CourseStatus, QuestionType, RouteMode, SubmissionStatus } from "@/types/course.types";

export const AUDIENCE_LABELS: Record<CourseAudience, string> = {
    todos: "Docentes y estudiantes",
    docentes: "Solo docentes",
    estudiantes: "Solo estudiantes",
};

export const AUDIENCE_OPTIONS: readonly { value: CourseAudience; label: string }[] = [
    { value: "todos", label: AUDIENCE_LABELS.todos },
    { value: "docentes", label: AUDIENCE_LABELS.docentes },
    { value: "estudiantes", label: AUDIENCE_LABELS.estudiantes },
];

export const ROUTE_MODE_LABELS: Record<RouteMode, string> = {
    libre: "Ruta libre",
    secuencial: "Ruta secuencial",
};

export const ROUTE_MODE_OPTIONS: readonly { value: RouteMode; label: string }[] = [
    { value: "libre", label: "Libre: el estudiante elige el orden" },
    { value: "secuencial", label: "Secuencial: cada lección se abre al completar la anterior" },
];

export const STATUS_LABELS: Record<CourseStatus, string> = {
    borrador: "Borrador",
    publicado: "Publicado",
};

export const COURSE_ROLE_LABELS: Record<CourseRole, string> = {
    propietario: "Propietario",
    co_docente: "Co-docente",
    administrador: "Administrador",
};

/** Máximo de materiales por lección (igual que el backend). */
export const MAX_RESOURCES = 20;

/**
 * Materiales PDF y videos subidos a la lección (iguales que el backend:
 * MEGAS_MAXIMOS_MATERIAL y MEGAS_MAXIMOS_VIDEO). El backend vuelve a validar todo.
 */
export const LESSON_FILE_RULES = {
    material: { label: "PDF", maxMb: 25, accept: "application/pdf,.pdf", mimes: ["application/pdf"] },
    video: { label: "video MP4 o WebM", maxMb: 500, accept: "video/mp4,video/webm,.mp4,.webm", mimes: ["video/mp4", "video/webm"] },
} as const;

export const MAX_LESSON_FILES = 15;

export const QUESTION_TYPE_LABELS: Record<QuestionType, string> = {
    opcion_unica: "Opción única",
    opcion_multiple: "Opción múltiple",
    verdadero_falso: "Verdadero o falso",
};

export const QUESTION_TYPE_OPTIONS: readonly { value: QuestionType; label: string }[] = [
    { value: "opcion_unica", label: QUESTION_TYPE_LABELS.opcion_unica },
    { value: "opcion_multiple", label: QUESTION_TYPE_LABELS.opcion_multiple },
    { value: "verdadero_falso", label: QUESTION_TYPE_LABELS.verdadero_falso },
];

export const ATTEMPT_LIMIT_OPTIONS: readonly { value: string; label: string }[] = [
    { value: "", label: "Ilimitados" },
    { value: "1", label: "1 intento" },
    { value: "2", label: "2 intentos" },
    { value: "3", label: "3 intentos" },
    { value: "5", label: "5 intentos" },
];

/** Límites del cuestionario (iguales que el backend). */
export const MAX_QUESTIONS = 50;
export const MAX_OPTIONS = 8;

/** Exámenes escritos (igual que el backend). */
export const SUBMISSION_LIMITS = {
    maxFiles: 5,
    maxFileMb: 10,
    maxTextLength: 20000,
    accept: ".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document",
    extensions: ["pdf", "doc", "docx"],
} as const;

export const SUBMISSION_STATUS_LABELS: Record<SubmissionStatus, string> = {
    pendiente: "En revisión",
    aprobada: "Aprobada",
    rechazada: "Desaprobada",
};
