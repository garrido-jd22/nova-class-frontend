import type { TeacherRequestStatus } from "@/types/teacher-request.types";

export const REQUEST_STATUS_LABELS: Record<TeacherRequestStatus, string> = {
    pendiente: "Pendiente",
    aprobada: "Aprobada",
    rechazada: "Rechazada",
};

export const REQUEST_STATUS_FILTERS: readonly { value: TeacherRequestStatus | ""; label: string }[] = [
    { value: "pendiente", label: "Pendientes" },
    { value: "aprobada", label: "Aprobadas" },
    { value: "rechazada", label: "Rechazadas" },
    { value: "", label: "Todas" },
];

export const REQUEST_STATUS_STYLES: Record<TeacherRequestStatus, string> = {
    pendiente: "bg-amber-100 text-amber-800 dark:bg-amber-900/40 dark:text-amber-300",
    aprobada: "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300",
    rechazada: "bg-surface-muted text-muted",
};
