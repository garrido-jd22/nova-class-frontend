/** Tipo de aviso (`TipoNotificacion`). */
export type NotificationType =
    | "solicitud_docente"
    | "curso_nuevo"
    | "curso_actualizado"
    | "recordatorio_curso"
    | "entrega_revisada"
    | "inscritos_curso"
    | "estudiante_aprobo"
    | "estudiante_reprobo"
    | "entrega_por_revisar";

export interface AppNotification {
    id: string;
    tipo: NotificationType;
    titulo: string;
    mensaje: string;
    /** Ruta de la app a la que lleva el aviso. */
    enlace: string | null;
    leida_en: string | null;
    fecha_creacion: string;
}

export interface NotificationList {
    no_leidas: number;
    elementos: AppNotification[];
}
