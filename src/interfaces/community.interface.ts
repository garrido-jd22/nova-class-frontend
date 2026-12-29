import type { MessageKind } from "@/types/community.types";
import type { UserRole } from "@/types/user.types";

export interface MessageAuthor {
    id: string;
    nombre_completo: string;
    rol: UserRole;
    foto_url: string | null;
    es_docente_del_curso: boolean;
}

export interface LessonMessage {
    id: string;
    tipo: MessageKind;
    contenido: string;
    autor: MessageAuthor;
    creado_en: string;
    editado_en: string | null;
    destacada: boolean;
    resuelta: boolean;
    puede_editar: boolean;
    puede_borrar: boolean;
    puede_destacar: boolean;
    respuestas: LessonMessage[];
}

export interface LessonConversation {
    mensajes: LessonMessage[];
    total: number;
    puede_moderar: boolean;
}

export interface PendingQuestion {
    id: string;
    curso_id: string;
    curso_titulo: string;
    leccion_id: string;
    leccion_titulo: string;
    autor: MessageAuthor;
    contenido: string;
    creado_en: string;
    total_respuestas: number;
}

export interface PendingQuestions {
    preguntas: PendingQuestion[];
    total: number;
}
