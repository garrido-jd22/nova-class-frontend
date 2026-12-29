"use client";

import { useCallback, useEffect, useState } from "react";
import type { CourseDetail } from "@/interfaces/course.interface";
import { ApiError } from "@/lib/services/api.service";
import { getCourse } from "@/lib/services/courses.service";
import { toast } from "@/lib/stores/toast.store";

/**
 * Estado del editor de un curso. Cada acción del backend devuelve el curso completo,
 * así que `run` solo reemplaza el estado con la respuesta.
 */
export function useCourseEditor(courseId: string) {
    const [course, setCourse] = useState<CourseDetail | null>(null);
    const [loadError, setLoadError] = useState<ApiError | null>(null);
    const [actionError, setActionError] = useState<string | null>(null);
    const [busy, setBusy] = useState(false);

    useEffect(() => {
        let ignore = false;
        getCourse(courseId)
            .then((result) => !ignore && setCourse(result))
            .catch(
                (err) =>
                    !ignore &&
                    setLoadError(err instanceof ApiError ? err : new ApiError(0, "ERROR", "No fue posible cargar el curso."))
            );
        return () => {
            ignore = true;
        };
    }, [courseId]);

    /** Ejecuta una acción; devuelve true si salió bien. Los errores quedan en `actionError`. */
    const run = useCallback(async (action: () => Promise<CourseDetail>, successMessage?: string) => {
        setBusy(true);
        setActionError(null);
        try {
            setCourse(await action());
            if (successMessage) toast.success(successMessage);
            return true;
        } catch (err) {
            setActionError(err instanceof ApiError ? err.message : "No fue posible guardar el cambio.");
            return false;
        } finally {
            setBusy(false);
        }
    }, []);

    const clearMessages = useCallback(() => {
        setActionError(null);
    }, []);

    return {
        course,
        loading: !course && !loadError,
        loadError,
        actionError,
        busy,
        run,
        clearMessages,
        replaceCourse: setCourse,
    };
}
