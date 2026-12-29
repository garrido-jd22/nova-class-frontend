import type { UserSummary } from "@/interfaces/user.interface";
import type { QuestionType } from "@/types/course.types";

// --------------------------
// Docente
// --------------------------
export interface QuizOptionPayload {
    texto: string;
    es_correcta: boolean;
}

export interface QuizQuestionPayload {
    enunciado: string;
    tipo: QuestionType;
    explicacion: string;
    opciones: QuizOptionPayload[];
}

/** Cuestionario completo que envía el docente (`SolicitudCuestionario`). */
export interface QuizPayload {
    instrucciones: string;
    puntaje_aprobacion: number;
    intentos_maximos: number | null;
    mostrar_respuestas: boolean;
    preguntas: QuizQuestionPayload[];
}

/** Cuestionario con respuestas correctas, para el editor (`CuestionarioDocente`). */
export interface TeacherQuiz extends Omit<QuizPayload, "preguntas"> {
    id: string;
    leccion_id: string;
    total_intentos: number;
    preguntas: (QuizQuestionPayload & { id: string; opciones: (QuizOptionPayload & { id: string })[] })[];
}

export interface QuizStudentResult {
    estudiante: UserSummary;
    intentos: number;
    mejor_puntaje: number;
    aprobado: boolean;
    ultimo_intento: string;
}

export interface QuizResults {
    puntaje_aprobacion: number;
    total_inscritos: number;
    presentaron: number;
    aprobaron: number;
    estudiantes: QuizStudentResult[];
}

// --------------------------
// Estudiante
// --------------------------
export interface StudentQuizQuestion {
    id: string;
    enunciado: string;
    tipo: QuestionType;
    opciones: { id: string; texto: string }[];
}

export interface QuizAttempt {
    id: string;
    puntaje: number;
    aciertos: number;
    total_preguntas: number;
    aprobado: boolean;
    fecha: string;
}

export interface QuestionCorrection {
    pregunta_id: string;
    correcta: boolean;
    opciones_elegidas: string[];
    /** Solo si el docente decidió mostrar las respuestas. */
    opciones_correctas: string[] | null;
    explicacion: string | null;
}

export interface AttemptResult {
    intento: QuizAttempt;
    preguntas: QuestionCorrection[];
}

/** Cuestionario sin respuestas, con mis intentos (`CuestionarioEstudiante`). */
export interface StudentQuiz {
    id: string;
    leccion_id: string;
    instrucciones: string;
    puntaje_aprobacion: number;
    intentos_maximos: number | null;
    intentos_usados: number;
    /** `null` si son ilimitados. */
    intentos_restantes: number | null;
    aprobado: boolean;
    mejor_puntaje: number | null;
    preguntas: StudentQuizQuestion[];
    ultimo_resultado: AttemptResult | null;
}

export interface QuizAnswer {
    pregunta_id: string;
    opciones: string[];
}

export interface SubmitAttemptResponse {
    resultado: AttemptResult;
    cuestionario: StudentQuiz;
    leccion_completada: boolean;
}
