import type { LessonConversation, LessonMessage } from "@/interfaces/community.interface";
import { apiRequest } from "@/lib/services/api.service";
import type { RootMessageKind } from "@/types/community.types";

/** Conversación de cada lección. Las acciones devuelven el mensaje raíz con sus respuestas. */
const lessonMessages = (courseId: string, lessonId: string) =>
    `/comunidad/cursos/${courseId}/lecciones/${lessonId}/mensajes`;
const message = (id: string) => `/comunidad/mensajes/${id}`;

export const getConversation = (courseId: string, lessonId: string) =>
    apiRequest<LessonConversation>(lessonMessages(courseId, lessonId));
export const postMessage = (courseId: string, lessonId: string, tipo: RootMessageKind, contenido: string) =>
    apiRequest<LessonMessage>(lessonMessages(courseId, lessonId), { method: "POST", body: JSON.stringify({ tipo, contenido }) });
export const replyToMessage = (id: string, contenido: string) =>
    apiRequest<LessonMessage>(`${message(id)}/respuestas`, { method: "POST", body: JSON.stringify({ contenido }) });
export const editMessage = (id: string, contenido: string) =>
    apiRequest<LessonMessage>(message(id), { method: "PUT", body: JSON.stringify({ contenido }) });
export const deleteMessage = (id: string) => apiRequest<void>(message(id), { method: "DELETE" });
export const setHighlighted = (id: string, destacada: boolean) =>
    apiRequest<LessonMessage>(`${message(id)}/destacada`, { method: "PUT", body: JSON.stringify({ destacada }) });

