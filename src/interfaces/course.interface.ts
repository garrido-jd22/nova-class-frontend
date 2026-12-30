import type { UserSummary } from "@/interfaces/user.interface";
import type { CourseAudience, CourseRole, CourseStatus, LessonType, RouteMode } from "@/types/course.types";

export interface LessonResource {
    id: string;
    titulo: string;
    url: string;
}

export type LessonFileType = "material" | "video";

/** Material PDF o video subido a la lección. La URL para verlo se pide aparte porque vence. */
export interface LessonFile {
    id: string;
    tipo: LessonFileType;
    titulo: string;
    nombre_original: string;
    tipo_mime: string;
    tamano_bytes: number;
}

/** Datos para subir el archivo directo al almacenamiento (R2 en producción). */
export interface UploadTicket {
    archivo_id: string;
    url_subida: string;
    metodo: "PUT";
    cabeceras: Record<string, string>;
    expira_en: string;
}

/** URL temporal y firmada para ver o descargar un archivo privado. */
export interface SignedFileUrl {
    url: string;
    tipo_mime: string;
    expira_en: string;
}

export interface Lesson {
    id: string;
    modulo_id: string;
    tipo: LessonType;
    titulo: string;
    contenido: string;
    url_video: string | null;
    video_youtube_id: string | null;
    duracion_minutos: number | null;
    orden: number;
    recursos: LessonResource[];
    archivos: LessonFile[];
    tiene_cuestionario: boolean;
    /** Examen escrito: la entrega debe llevar al menos un archivo. */
    adjuntos_obligatorios: boolean;
}

export interface CourseModule {
    id: string;
    titulo: string;
    descripcion: string;
    orden: number;
    lecciones: Lesson[];
}

export interface CoTeacher {
    usuario: UserSummary;
    fecha_creacion: string;
}

/** Tarjeta de "Mis cursos" (`CursoResumen`). */
export interface CourseSummary {
    id: string;
    titulo: string;
    resumen: string;
    portada_url: string | null;
    audiencia: CourseAudience;
    estado: CourseStatus;
    propietario: UserSummary;
    mi_rol: CourseRole;
    total_modulos: number;
    total_lecciones: number;
    fecha_actualizacion: string;
}

/** Curso completo para el editor (`CursoDetalle`). */
export interface CourseDetail {
    id: string;
    titulo: string;
    resumen: string;
    descripcion: string;
    portada_url: string | null;
    audiencia: CourseAudience;
    modo_ruta: RouteMode;
    estado: CourseStatus;
    publicado_en: string | null;
    fecha_creacion: string;
    fecha_actualizacion: string;
    propietario: UserSummary;
    co_docentes: CoTeacher[];
    modulos: CourseModule[];
    mi_rol: CourseRole | null;
}

export interface CoursePayload {
    titulo: string;
    resumen: string;
    descripcion: string;
    audiencia: CourseAudience;
    modo_ruta: RouteMode;
}

export interface ModulePayload {
    titulo: string;
    descripcion: string;
}

export interface ResourcePayload {
    titulo: string;
    url: string;
}

export interface LessonPayload {
    /** Solo al crear; el tipo no cambia después. */
    tipo?: LessonType;
    titulo: string;
    contenido: string;
    url_video: string | null;
    duracion_minutos: number | null;
    recursos: ResourcePayload[];
    adjuntos_obligatorios?: boolean;
}

/** Curso publicado en el catálogo (`CursoCatalogo`). */
export interface CatalogCourse {
    id: string;
    titulo: string;
    resumen: string;
    portada_url: string | null;
    audiencia: CourseAudience;
    modo_ruta: RouteMode;
    docente: string;
    docente_id: string;
    docente_foto_url: string | null;
    total_modulos: number;
    total_lecciones: number;
    publicado_en: string | null;
}

export interface CatalogCourseDetail extends CatalogCourse {
    descripcion: string;
    co_docentes: string[];
    modulos: {
        id: string;
        titulo: string;
        descripcion: string;
        lecciones: { id: string; titulo: string; duracion_minutos: number | null; tiene_video: boolean; tiene_cuestionario: boolean }[];
    }[];
    inscrito: boolean;
    es_docente_del_curso: boolean;
}

export interface CatalogPage {
    elementos: CatalogCourse[];
    total: number;
    pagina: number;
    tamano_pagina: number;
}
