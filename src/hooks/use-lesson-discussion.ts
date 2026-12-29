"use client";

import { useCallback, useEffect, useState } from "react";
import type { LessonConversation, LessonMessage } from "@/interfaces/community.interface";
import { ApiError } from "@/lib/services/api.service";
import {
    deleteMessage,
    editMessage,
    getConversation,
    postMessage,
    replyToMessage,
    setHighlighted,
} from "@/lib/services/community.service";
import type { RootMessageKind } from "@/types/community.types";
import { toast } from "@/lib/stores/toast.store";

const errorText = (err: unknown, fallback: string) => (err instanceof ApiError ? err.message : fallback);

/**
 * Conversación de una lección. Cada acción devuelve el mensaje raíz actualizado y se
 * reemplaza en la lista, así no hace falta recargar todo.
 * Las acciones devuelven `true` si salieron bien, para que el formulario se limpie.
 */
export function useLessonDiscussion(courseId: string, lessonId: string) {
    const [state, setState] = useState<{ key: string | null; data: LessonConversation | null; error: string | null }>({
        key: null,
        data: null,
        error: null,
    });
    const key = `${courseId}/${lessonId}`;

    useEffect(() => {
        let ignore = false;
        getConversation(courseId, lessonId)
            .then((data) => !ignore && setState({ key, data, error: null }))
            .catch((err) => !ignore && setState({ key, data: null, error: errorText(err, "No fue posible cargar la conversación.") }));
        return () => {
            ignore = true;
        };
    }, [courseId, lessonId, key]);

    const current = state.key === key ? state : { key, data: null, error: null };

    const replaceRoot = useCallback((root: LessonMessage, prepend = false) => {
        setState((prev) => {
            if (!prev.data) return prev;
            const exists = prev.data.mensajes.some((m) => m.id === root.id);
            const mensajes = exists
                ? prev.data.mensajes.map((m) => (m.id === root.id ? root : m))
                : prepend
                  ? [root, ...prev.data.mensajes]
                  : prev.data.mensajes;
            return { ...prev, data: { ...prev.data, mensajes, total: prev.data.total + (exists ? 0 : 1) } };
        });
    }, []);

    const run = useCallback(async (action: () => Promise<void>, fallback: string): Promise<boolean> => {
        try {
            await action();
            return true;
        } catch (err) {
            toast.error(errorText(err, fallback));
            return false;
        }
    }, []);

    const publish = (kind: RootMessageKind, text: string) =>
        run(async () => replaceRoot(await postMessage(courseId, lessonId, kind, text), true), "No fue posible publicar tu mensaje.");

    const reply = (messageId: string, text: string) =>
        run(async () => replaceRoot(await replyToMessage(messageId, text)), "No fue posible publicar tu respuesta.");

    const edit = (messageId: string, text: string) =>
        run(async () => replaceRoot(await editMessage(messageId, text)), "No fue posible guardar el cambio.");

    const highlight = (messageId: string, value: boolean) =>
        run(async () => replaceRoot(await setHighlighted(messageId, value)), "No fue posible destacar la respuesta.");

    const remove = (message: LessonMessage, rootId: string) =>
        run(async () => {
            await deleteMessage(message.id);
            setState((prev) => {
                if (!prev.data) return prev;
                if (message.id === rootId) {
                    return {
                        ...prev,
                        data: { ...prev.data, mensajes: prev.data.mensajes.filter((m) => m.id !== rootId), total: prev.data.total - 1 },
                    };
                }
                const mensajes = prev.data.mensajes.map((m) => {
                    if (m.id !== rootId) return m;
                    const respuestas = m.respuestas.filter((r) => r.id !== message.id);
                    return { ...m, respuestas, resuelta: m.tipo === "pregunta" && respuestas.some((r) => r.destacada) };
                });
                return { ...prev, data: { ...prev.data, mensajes } };
            });
        }, "No fue posible borrar el mensaje.");

    return {
        conversation: current.data,
        loading: !current.data && !current.error,
        loadError: current.error,
        publish,
        reply,
        edit,
        highlight,
        remove,
    };
}
