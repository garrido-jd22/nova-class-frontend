/** Reporte del curso para sus docentes (GET /cursos/{id}/reporte). */
export interface CourseReportSummary {
    inscritos: number;
    activos_7_dias: number;
    completaron: number;
    certificados: number;
    progreso_promedio: number;
    preguntas_sin_responder: number;
    /** Entregas de exámenes escritos que esperan revisión. */
    entregas_por_revisar: number;
}

export interface LessonProgressReport {
    leccion_id: string;
    titulo: string;
    modulo: string;
    completaron: number;
    porcentaje: number;
    mensajes: number;
}

export interface QuestionStat {
    pregunta_id: string;
    enunciado: string;
    respuestas: number;
    porcentaje_acierto: number;
    dificil: boolean;
}

export interface QuizReport {
    leccion_id: string;
    leccion_titulo: string;
    puntaje_aprobacion: number;
    presentaron: number;
    aprobaron: number;
    promedio_mejor_puntaje: number | null;
    preguntas: QuestionStat[];
}

export interface StudentReport {
    id: string;
    nombre_completo: string;
    foto_url: string | null;
    porcentaje: number;
    completado: boolean;
    certificado: boolean;
    fecha_inscripcion: string;
    ultima_actividad: string;
    dias_sin_actividad: number;
    inactivo: boolean;
}

export interface CourseReport {
    curso_id: string;
    titulo: string;
    dias_para_inactividad: number;
    resumen: CourseReportSummary;
    lecciones: LessonProgressReport[];
    cuestionarios: QuizReport[];
    estudiantes: StudentReport[];
}
