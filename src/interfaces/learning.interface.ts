import type { CatalogCourse, LessonFile, LessonResource } from "@/interfaces/course.interface";
import type { LessonType, RouteMode, SubmissionStatus } from "@/types/course.types";

/** Avance del estudiante en un curso (`ProgresoCurso`). */
export interface CourseProgress {
    lecciones_completadas: number;
    total_lecciones: number;
    porcentaje: number;
    completado: boolean;
}

/** Tarjeta de "Mi aprendizaje" (`InscripcionResumen`). */
export interface Enrollment {
    curso: CatalogCourse;
    fecha_inscripcion: string;
    ultima_actividad: string;
    progreso: CourseProgress;
    siguiente_leccion_id: string | null;
    certificado_codigo: string | null;
}

export interface SubmissionFile {
    id: string;
    nombre: string;
    tipo_mime: string;
    tamano_bytes: number;
}

/** Última entrega del estudiante en un examen escrito (`EntregaEstudiante`). */
export interface StudentSubmission {
    id: string;
    estado: SubmissionStatus;
    texto: string;
    comentario: string;
    fecha_entrega: string;
    fecha_revision: string | null;
    archivos: SubmissionFile[];
}

/** Elemento del curso en el aula. Si está bloqueado, solo trae el título. */
export interface ClassroomLesson {
    id: string;
    tipo: LessonType;
    titulo: string;
    duracion_minutos: number | null;
    completada: boolean;
    bloqueada: boolean;
    /** La lección se completa al aprobar su cuestionario. */
    tiene_cuestionario: boolean;
    contenido: string;
    video_youtube_id: string | null;
    recursos: LessonResource[];
    archivos: LessonFile[];
    adjuntos_obligatorios: boolean;
    entrega: StudentSubmission | null;
}

export interface ClassroomModule {
    id: string;
    titulo: string;
    descripcion: string;
    lecciones: ClassroomLesson[];
}

/** Curso tal como lo ve el estudiante inscrito (`CursoAula`). */
export interface Classroom {
    id: string;
    titulo: string;
    resumen: string;
    portada_url: string | null;
    modo_ruta: RouteMode;
    docente: string;
    docente_id: string;
    co_docentes: string[];
    fecha_inscripcion: string;
    progreso: CourseProgress;
    siguiente_leccion_id: string | null;
    certificado_codigo: string | null;
    modulos: ClassroomModule[];
}

/** Certificado de un curso aprobado (`CertificadoRespuesta`). Es lo que ve quien lo verifica. */
export interface Certificate {
    codigo: string;
    curso_id: string | null;
    nombre_estudiante: string;
    titulo_curso: string;
    docentes: string;
    /** Intensidad en horas, si las lecciones tienen duración. */
    horas: number | null;
    fecha_emision: string;
}
