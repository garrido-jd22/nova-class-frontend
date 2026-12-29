import type {
    CourseDetail,
    CoursePayload,
    LessonPayload,
    ModulePayload,
} from "@/interfaces/course.interface";
import { apiRequest } from "@/lib/services/api.service";

/**
 * Constructor de cursos. Cada operación sobre el contenido devuelve el curso completo
 * actualizado, así la pantalla siempre muestra lo que quedó guardado.
 */
const base = (courseId: string) => `/cursos/${courseId}`;
const json = (method: string, body?: unknown): RequestInit => ({
    method,
    body: body === undefined ? undefined : JSON.stringify(body),
});

export const getCourse = (id: string) => apiRequest<CourseDetail>(base(id));
export const createCourse = (payload: CoursePayload) => apiRequest<CourseDetail>("/cursos", json("POST", payload));
export const updateCourse = (id: string, payload: Partial<CoursePayload>) =>
    apiRequest<CourseDetail>(base(id), json("PATCH", payload));
export function uploadCourseCover(id: string, file: File): Promise<CourseDetail> {
    const body = new FormData();
    body.append("archivo", file);
    return apiRequest<CourseDetail>(`${base(id)}/portada`, { method: "PUT", body });
}
export const removeCourseCover = (id: string) => apiRequest<CourseDetail>(`${base(id)}/portada`, { method: "DELETE" });
export const deleteCourse = (id: string) => apiRequest<void>(base(id), json("DELETE"));
export const setCoursePublished = (id: string, publish: boolean) =>
    apiRequest<CourseDetail>(`${base(id)}/${publish ? "publicar" : "despublicar"}`, json("POST"));

export const addCoTeacher = (id: string, correo: string) =>
    apiRequest<CourseDetail>(`${base(id)}/co-docentes`, json("POST", { correo }));
export const removeCoTeacher = (id: string, userId: string) =>
    apiRequest<CourseDetail>(`${base(id)}/co-docentes/${userId}`, json("DELETE"));

export const createModule = (id: string, payload: ModulePayload) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos`, json("POST", payload));
export const updateModule = (id: string, moduleId: string, payload: Partial<ModulePayload>) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos/${moduleId}`, json("PATCH", payload));
export const deleteModule = (id: string, moduleId: string) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos/${moduleId}`, json("DELETE"));
export const reorderModules = (id: string, ids: string[]) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos/orden`, json("PUT", { ids }));

export const createLesson = (id: string, moduleId: string, payload: LessonPayload) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos/${moduleId}/lecciones`, json("POST", payload));
export const updateLesson = (id: string, lessonId: string, payload: Partial<LessonPayload>) =>
    apiRequest<CourseDetail>(`${base(id)}/lecciones/${lessonId}`, json("PATCH", payload));
export const deleteLesson = (id: string, lessonId: string) =>
    apiRequest<CourseDetail>(`${base(id)}/lecciones/${lessonId}`, json("DELETE"));
export const reorderLessons = (id: string, moduleId: string, ids: string[]) =>
    apiRequest<CourseDetail>(`${base(id)}/modulos/${moduleId}/lecciones/orden`, json("PUT", { ids }));
