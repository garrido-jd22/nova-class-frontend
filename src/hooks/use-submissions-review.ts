"use client";

import { useCallback, useEffect, useState } from "react";
import type { ReviewPayload, TeacherSubmission } from "@/interfaces/submission.interface";
import { ApiError } from "@/lib/services/api.service";
import { listSubmissions, reviewSubmission } from "@/lib/services/submissions.service";
import { toast } from "@/lib/stores/toast.store";

export type SubmissionFilter = "pendiente" | "revisadas" | "todas";

/** Entregas de exámenes escritos de un curso y su revisión. */
export function useSubmissionsReview(courseId: string) {
    const [items, setItems] = useState<TeacherSubmission[] | null>(null);
    const [error, setError] = useState<ApiError | null>(null);
    const [filter, setFilter] = useState<SubmissionFilter>("pendiente");
    const [reviewingId, setReviewingId] = useState<string | null>(null);

    useEffect(() => {
        let ignore = false;
        listSubmissions(courseId)
            .then((data) => !ignore && setItems(data))
            .catch(
                (err) =>
                    !ignore &&
                    setError(err instanceof ApiError ? err : new ApiError(0, "ERROR", "No fue posible cargar las entregas."))
            );
        return () => {
            ignore = true;
        };
    }, [courseId]);

    const review = useCallback(
        async (submissionId: string, payload: ReviewPayload) => {
            setReviewingId(submissionId);
            try {
                const updated = await reviewSubmission(courseId, submissionId, payload);
                setItems((prev) => prev?.map((item) => (item.id === updated.id ? updated : item)) ?? prev);
                toast.success(payload.aprobada ? "Entrega aprobada." : "Entrega desaprobada. El estudiante verá tu comentario.");
                return true;
            } catch (err) {
                toast.error(err instanceof ApiError ? err.message : "No fue posible guardar la revisión.");
                return false;
            } finally {
                setReviewingId(null);
            }
        },
        [courseId]
    );

    const pendingCount = items?.filter((item) => item.estado === "pendiente").length ?? 0;
    const visible =
        items?.filter((item) =>
            filter === "todas" ? true : filter === "pendiente" ? item.estado === "pendiente" : item.estado !== "pendiente"
        ) ?? [];

    return { items, visible, error, loading: items === null && error === null, filter, setFilter, pendingCount, reviewingId, review };
}
