"use client";

import { useCallback, useState } from "react";
import { useAsyncResource } from "@/hooks/use-async-resource";
import type { AttemptResult, StudentQuiz } from "@/interfaces/quiz.interface";
import { ApiError } from "@/lib/services/api.service";
import { getStudentQuiz, submitQuizAttempt } from "@/lib/services/quiz.service";

/**
 * Cuestionario de una lección en el aula: responderlo, ver la corrección y reintentar.
 * Al volver a la lección se muestra la corrección del último intento.
 */
export function useLessonQuiz(courseId: string, lessonId: string, onLessonCompleted: () => void) {
    const { data, error, loading } = useAsyncResource(
        `${courseId}:${lessonId}`,
        () => getStudentQuiz(courseId, lessonId),
        "No fue posible cargar el cuestionario."
    );
    const [updated, setUpdated] = useState<StudentQuiz | null>(null);
    const [latest, setLatest] = useState<AttemptResult | null>(null);
    const [retaking, setRetaking] = useState(false);
    const [answers, setAnswers] = useState<Record<string, string[]>>({});
    const [submitting, setSubmitting] = useState(false);
    const [submitError, setSubmitError] = useState<string | null>(null);

    const quiz = updated ?? data;
    const result = latest ?? quiz?.ultimo_resultado ?? null;
    const canRetry = quiz ? quiz.intentos_restantes !== 0 : false;
    const showingResult = Boolean(result) && !retaking;

    const choose = useCallback((questionId: string, optionId: string, multiple: boolean) => {
        setSubmitError(null);
        setAnswers((prev) => {
            if (!multiple) return { ...prev, [questionId]: [optionId] };
            const current = prev[questionId] ?? [];
            const next = current.includes(optionId) ? current.filter((id) => id !== optionId) : [...current, optionId];
            return { ...prev, [questionId]: next };
        });
    }, []);

    const retry = useCallback(() => {
        setAnswers({});
        setSubmitError(null);
        setRetaking(true);
    }, []);

    const submit = useCallback(async () => {
        if (!quiz) return;
        const missing = quiz.preguntas.filter((pregunta) => !(answers[pregunta.id]?.length ?? 0)).length;
        if (missing) {
            setSubmitError(`Responde todas las preguntas antes de enviar. Te ${missing === 1 ? "falta 1" : `faltan ${missing}`}.`);
            return;
        }
        setSubmitting(true);
        setSubmitError(null);
        try {
            const response = await submitQuizAttempt(
                courseId,
                lessonId,
                quiz.preguntas.map((pregunta) => ({ pregunta_id: pregunta.id, opciones: answers[pregunta.id] }))
            );
            setUpdated(response.cuestionario);
            setLatest(response.resultado);
            setRetaking(false);
            setAnswers({});
            if (response.resultado.intento.aprobado) onLessonCompleted();
        } catch (err) {
            setSubmitError(err instanceof ApiError ? err.message : "No fue posible enviar tus respuestas.");
        } finally {
            setSubmitting(false);
        }
    }, [quiz, answers, courseId, lessonId, onLessonCompleted]);

    return {
        quiz,
        error,
        loading,
        result,
        showingResult,
        canRetry,
        answers,
        submitting,
        submitError,
        choose,
        retry,
        submit,
    };
}
