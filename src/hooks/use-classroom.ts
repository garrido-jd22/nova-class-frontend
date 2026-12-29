"use client";

import { useCallback, useState } from "react";
import { useAsyncResource } from "@/hooks/use-async-resource";
import type { Classroom } from "@/interfaces/learning.interface";
import { ApiError } from "@/lib/services/api.service";
import { getClassroom, setLessonCompleted } from "@/lib/services/learning.service";
import { toast } from "@/lib/stores/toast.store";

/** Aula del estudiante: carga el curso y guarda el avance de cada lección. */
export function useClassroom(courseId: string) {
    const { data, error, loading } = useAsyncResource(courseId, () => getClassroom(courseId), "No fue posible cargar el curso.");
    // Tras cada cambio, el backend devuelve el aula actualizada y reemplaza la cargada.
    const [updated, setUpdated] = useState<Classroom | null>(null);
    const [togglingLessonId, setTogglingLessonId] = useState<string | null>(null);

    const toggleLesson = useCallback(
        async (lessonId: string, completed: boolean) => {
            setTogglingLessonId(lessonId);
            try {
                setUpdated(await setLessonCompleted(courseId, lessonId, completed));
                return true;
            } catch (err) {
                toast.error(err instanceof ApiError ? err.message : "No fue posible guardar tu avance.");
                return false;
            } finally {
                setTogglingLessonId(null);
            }
        },
        [courseId]
    );

    /** Vuelve a pedir el aula, por ejemplo tras aprobar un cuestionario. */
    const refresh = useCallback(async () => {
        try {
            setUpdated(await getClassroom(courseId));
        } catch {
            // Si falla, el aula sigue mostrando lo último cargado.
        }
    }, [courseId]);

    return { classroom: updated ?? data, error, loading, togglingLessonId, toggleLesson, refresh, replace: setUpdated };
}
