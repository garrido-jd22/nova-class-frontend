import type {
    QuizAnswer,
    QuizPayload,
    QuizResults,
    StudentQuiz,
    SubmitAttemptResponse,
    TeacherQuiz,
} from "@/interfaces/quiz.interface";
import { apiRequest } from "@/lib/services/api.service";

/** Cuestionarios: el docente los arma por lección y el estudiante los presenta en el aula. */
const teacherQuiz = (courseId: string, lessonId: string) => `/cursos/${courseId}/lecciones/${lessonId}/cuestionario`;
const studentQuiz = (courseId: string, lessonId: string) =>
    `/aprendizaje/cursos/${courseId}/lecciones/${lessonId}/cuestionario`;

export const getTeacherQuiz = (courseId: string, lessonId: string) =>
    apiRequest<TeacherQuiz>(teacherQuiz(courseId, lessonId));
export const saveQuiz = (courseId: string, lessonId: string, payload: QuizPayload) =>
    apiRequest<TeacherQuiz>(teacherQuiz(courseId, lessonId), { method: "PUT", body: JSON.stringify(payload) });
export const deleteQuiz = (courseId: string, lessonId: string) =>
    apiRequest<void>(teacherQuiz(courseId, lessonId), { method: "DELETE" });
export const getQuizResults = (courseId: string, lessonId: string) =>
    apiRequest<QuizResults>(`${teacherQuiz(courseId, lessonId)}/resultados`);

export const getStudentQuiz = (courseId: string, lessonId: string) =>
    apiRequest<StudentQuiz>(studentQuiz(courseId, lessonId));
export const submitQuizAttempt = (courseId: string, lessonId: string, respuestas: QuizAnswer[]) =>
    apiRequest<SubmitAttemptResponse>(`${studentQuiz(courseId, lessonId)}/intentos`, {
        method: "POST",
        body: JSON.stringify({ respuestas }),
    });
