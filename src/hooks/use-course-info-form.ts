"use client";

import { useCallback, useState, type FormEvent } from "react";
import type { CoursePayload } from "@/interfaces/course.interface";
import { ApiError } from "@/lib/services/api.service";
import { validateTitle } from "@/lib/validation/courses";
import { toast } from "@/lib/stores/toast.store";

export const EMPTY_COURSE: CoursePayload = { titulo: "", resumen: "", descripcion: "", audiencia: "todos", modo_ruta: "libre" };

/** Datos generales del curso (crear o editar). */
export function useCourseInfoForm(
    initial: CoursePayload,
    onSubmit: (payload: CoursePayload) => Promise<void>,
    successMessage: string
) {
    const [values, setValues] = useState(initial);
    const [titleError, setTitleError] = useState<string | undefined>();
    const [formError, setFormError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const setField = useCallback(<K extends keyof CoursePayload>(field: K, value: CoursePayload[K]) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        if (field === "titulo") setTitleError(undefined);
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const error = validateTitle(values.titulo);
            setTitleError(error);
            setFormError(null);
            if (error) return;

            setSubmitting(true);
            try {
                await onSubmit({ ...values, titulo: values.titulo.trim() });
                toast.success(successMessage);
            } catch (err) {
                setFormError(err instanceof ApiError ? err.message : "No fue posible guardar el curso.");
            } finally {
                setSubmitting(false);
            }
        },
        [values, onSubmit, successMessage]
    );

    return { values, titleError, formError, submitting, setField, handleSubmit };
}
