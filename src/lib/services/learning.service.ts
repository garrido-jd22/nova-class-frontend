import type { Certificate, Classroom } from "@/interfaces/learning.interface";
import { apiRequest } from "@/lib/services/api.service";

/** Inscripciones y avance del estudiante. Cada cambio devuelve el aula actualizada. */
const course = (courseId: string) => `/aprendizaje/cursos/${courseId}`;
const lesson = (courseId: string, lessonId: string) => `${course(courseId)}/lecciones/${lessonId}/completada`;

export const enroll = (courseId: string) => apiRequest<Classroom>(course(courseId), { method: "POST" });
export const unenroll = (courseId: string) => apiRequest<void>(course(courseId), { method: "DELETE" });
export const getClassroom = (courseId: string) => apiRequest<Classroom>(course(courseId));
export const setLessonCompleted = (courseId: string, lessonId: string, completed: boolean) =>
    apiRequest<Classroom>(lesson(courseId, lessonId), { method: completed ? "PUT" : "DELETE" });

/** Emite el certificado (o devuelve el que ya existe) al completar el curso. */
export const getCertificate = (courseId: string) =>
    apiRequest<Certificate>(`${course(courseId)}/certificado`, { method: "POST" });
export const listMyCertificates = () => apiRequest<Certificate[]>("/aprendizaje/certificados");
/** Verificación pública, sin sesión. */
