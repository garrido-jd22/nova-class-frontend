import { ClipboardCheck, FilePenLine, PlayCircle, type LucideIcon } from "lucide-react";
import type { LessonType } from "@/types/course.types";

interface LessonTypeMeta {
    label: string;
    /** Texto del botón para agregarlo a un módulo. */
    addLabel: string;
    icon: LucideIcon;
    /** Qué hace el estudiante con este elemento. */
    hint: string;
    added: string;
    deleted: string;
}

/** Tipos de elemento del contenido de un curso, en el orden en que se ofrecen. */
export const LESSON_TYPES: Record<LessonType, LessonTypeMeta> = {
    leccion: {
        label: "Lección",
        addLabel: "Lección",
        icon: PlayCircle,
        hint: "Texto, video de YouTube y materiales. El estudiante la marca como completada.",
        added: "Lección agregada.",
        deleted: "Lección eliminada.",
    },
    cuestionario: {
        label: "Cuestionario",
        addLabel: "Cuestionario",
        icon: ClipboardCheck,
        hint: "Preguntas que se corrigen solas. Se completa al aprobarlo.",
        added: "Cuestionario agregado. Ahora agrega sus preguntas.",
        deleted: "Cuestionario eliminado.",
    },
    examen_escrito: {
        label: "Examen escrito",
        addLabel: "Examen escrito",
        icon: FilePenLine,
        hint: "El estudiante responde con un texto y archivos Word o PDF. Se completa cuando lo apruebas.",
        added: "Examen escrito agregado.",
        deleted: "Examen escrito eliminado.",
    },
};

export const LESSON_TYPE_ORDER: readonly LessonType[] = ["leccion", "cuestionario", "examen_escrito"];
