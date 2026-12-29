"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { TeacherRequest } from "@/interfaces/teacher-request.interface";
import { ApiError } from "@/lib/services/api.service";
import { createTeacherRequest, getMyTeacherRequest } from "@/lib/services/teacher-requests.service";

export const MIN_REASON_LENGTH = 20;

/** Estado de la solicitud del estudiante para ser docente. */
export function useTeacherRequest() {
    const [request, setRequest] = useState<TeacherRequest | null>(null);
    const [loading, setLoading] = useState(true);
    const [formOpen, setFormOpen] = useState(false);
    const [reason, setReason] = useState("");
    const [reasonError, setReasonError] = useState<string | undefined>();
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    useEffect(() => {
        let ignore = false;
        getMyTeacherRequest()
            .then((result) => !ignore && setRequest(result))
            .catch((err) => !ignore && setError(err instanceof ApiError ? err.message : "No fue posible cargar tu solicitud."))
            .finally(() => !ignore && setLoading(false));
        return () => {
            ignore = true;
        };
    }, []);

    const changeReason = useCallback((value: string) => {
        setReason(value);
        setReasonError(undefined);
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (reason.trim().length < MIN_REASON_LENGTH) {
                setReasonError(`Cuéntanos un poco más (mínimo ${MIN_REASON_LENGTH} caracteres).`);
                return;
            }
            setSubmitting(true);
            setError(null);
            try {
                setRequest(await createTeacherRequest(reason.trim()));
                setFormOpen(false);
                setReason("");
            } catch (err) {
                setError(err instanceof ApiError ? err.message : "No fue posible enviar la solicitud.");
            } finally {
                setSubmitting(false);
            }
        },
        [reason]
    );

    return {
        request,
        loading,
        formOpen,
        reason,
        reasonError,
        error,
        submitting,
        setFormOpen,
        changeReason,
        handleSubmit,
    };
}
