"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { MAX_OPTIONS, MAX_QUESTIONS } from "@/config/courses";
import type { QuizPayload, TeacherQuiz } from "@/interfaces/quiz.interface";
import { ApiError } from "@/lib/services/api.service";
import { deleteQuiz, getTeacherQuiz, saveQuiz } from "@/lib/services/quiz.service";
import type { QuestionType } from "@/types/course.types";

export interface OptionRow {
    key: number;
    texto: string;
    es_correcta: boolean;
}

export interface QuestionRow {
    key: number;
    enunciado: string;
    tipo: QuestionType;
    explicacion: string;
    opciones: OptionRow[];
}

let nextKey = 0;
const option = (texto = "", es_correcta = false): OptionRow => ({ key: nextKey++, texto, es_correcta });
const trueFalse = () => [option("Verdadero", true), option("Falso")];
const blankQuestion = (): QuestionRow => ({
    key: nextKey++,
    enunciado: "",
    tipo: "opcion_unica",
    explicacion: "",
    opciones: [option(), option()],
});

function toRows(quiz: TeacherQuiz): QuestionRow[] {
    return quiz.preguntas.map((pregunta) => ({
        key: nextKey++,
        enunciado: pregunta.enunciado,
        tipo: pregunta.tipo,
        explicacion: pregunta.explicacion,
        opciones: pregunta.opciones.map((opcion) => option(opcion.texto, opcion.es_correcta)),
    }));
}

/** Mismas reglas que el backend, para avisar antes de enviar. */
function validateQuestion(question: QuestionRow): string | undefined {
    if (question.enunciado.trim().length < 3) return "Escribe la pregunta (mínimo 3 caracteres).";
    const textos = question.opciones.map((opcion) => opcion.texto.trim());
    if (textos.some((texto) => !texto)) return "Completa el texto de todas las opciones.";
    if (new Set(textos.map((texto) => texto.toLocaleLowerCase("es"))).size !== textos.length) {
        return "Las opciones no se pueden repetir.";
    }
    const correctas = question.opciones.filter((opcion) => opcion.es_correcta).length;
    if (question.tipo === "opcion_multiple" && correctas < 1) return "Falta marcar al menos una opción correcta.";
    if (question.tipo !== "opcion_multiple" && correctas !== 1) return "Falta marcar la opción correcta.";
    return undefined;
}

/** Editor del cuestionario de una lección: carga, edita, valida, guarda y elimina. */
export function useQuizEditor(courseId: string, lessonId: string) {
    const [loading, setLoading] = useState(true);
    const [loadError, setLoadError] = useState<string | null>(null);
    const [exists, setExists] = useState(false);
    const [totalAttempts, setTotalAttempts] = useState(0);
    const [instrucciones, setInstrucciones] = useState("");
    const [puntaje, setPuntaje] = useState("70");
    const [intentos, setIntentos] = useState("");
    const [mostrarRespuestas, setMostrarRespuestas] = useState(true);
    const [questions, setQuestions] = useState<QuestionRow[]>([]);
    const [errors, setErrors] = useState<Record<number, string>>({});
    const [puntajeError, setPuntajeError] = useState<string>();
    const [formError, setFormError] = useState<string | null>(null);
    const [saving, setSaving] = useState(false);
    const [deleting, setDeleting] = useState(false);

    useEffect(() => {
        let ignore = false;
        getTeacherQuiz(courseId, lessonId)
            .then((quiz) => {
                if (ignore) return;
                setExists(true);
                setTotalAttempts(quiz.total_intentos);
                setInstrucciones(quiz.instrucciones);
                setPuntaje(String(quiz.puntaje_aprobacion));
                setIntentos(quiz.intentos_maximos ? String(quiz.intentos_maximos) : "");
                setMostrarRespuestas(quiz.mostrar_respuestas);
                setQuestions(toRows(quiz));
            })
            .catch((err) => {
                if (ignore) return;
                if (err instanceof ApiError && err.status === 404) setQuestions([blankQuestion()]);
                else setLoadError(err instanceof ApiError ? err.message : "No fue posible cargar el cuestionario.");
            })
            .finally(() => !ignore && setLoading(false));
        return () => {
            ignore = true;
        };
    }, [courseId, lessonId]);

    const updateQuestion = useCallback((key: number, change: (question: QuestionRow) => QuestionRow) => {
        setQuestions((prev) => prev.map((question) => (question.key === key ? change(question) : question)));
        setFormError(null);
        setErrors((prev) => {
            if (!(key in prev)) return prev;
            const next = { ...prev };
            delete next[key];
            return next;
        });
    }, []);

    const addQuestion = useCallback(
        () => setQuestions((prev) => (prev.length >= MAX_QUESTIONS ? prev : [...prev, blankQuestion()])),
        []
    );
    const removeQuestion = useCallback((key: number) => setQuestions((prev) => prev.filter((q) => q.key !== key)), []);
    const moveQuestion = useCallback((key: number, direction: -1 | 1) => {
        setQuestions((prev) => {
            const index = prev.findIndex((question) => question.key === key);
            const target = index + direction;
            if (index < 0 || target < 0 || target >= prev.length) return prev;
            const next = [...prev];
            [next[index], next[target]] = [next[target], next[index]];
            return next;
        });
    }, []);

    const setText = useCallback(
        (key: number, field: "enunciado" | "explicacion", value: string) =>
            updateQuestion(key, (question) => ({ ...question, [field]: value })),
        [updateQuestion]
    );

    const setType = useCallback(
        (key: number, tipo: QuestionType) =>
            updateQuestion(key, (question) => {
                if (tipo === question.tipo) return question;
                if (tipo === "verdadero_falso") return { ...question, tipo, opciones: trueFalse() };
                if (question.tipo === "verdadero_falso") return { ...question, tipo, opciones: [option(), option()] };
                // De múltiple a única: si había varias correctas, se desmarcan para elegir una.
                const correctas = question.opciones.filter((opcion) => opcion.es_correcta).length;
                const opciones =
                    tipo === "opcion_unica" && correctas > 1
                        ? question.opciones.map((opcion) => ({ ...opcion, es_correcta: false }))
                        : question.opciones;
                return { ...question, tipo, opciones };
            }),
        [updateQuestion]
    );

    const setOptionText = useCallback(
        (key: number, optionKey: number, texto: string) =>
            updateQuestion(key, (question) => ({
                ...question,
                opciones: question.opciones.map((opcion) => (opcion.key === optionKey ? { ...opcion, texto } : opcion)),
            })),
        [updateQuestion]
    );

    const toggleCorrect = useCallback(
        (key: number, optionKey: number) =>
            updateQuestion(key, (question) => ({
                ...question,
                opciones: question.opciones.map((opcion) =>
                    question.tipo === "opcion_multiple"
                        ? opcion.key === optionKey
                            ? { ...opcion, es_correcta: !opcion.es_correcta }
                            : opcion
                        : { ...opcion, es_correcta: opcion.key === optionKey }
                ),
            })),
        [updateQuestion]
    );

    const addOption = useCallback(
        (key: number) =>
            updateQuestion(key, (question) =>
                question.opciones.length >= MAX_OPTIONS ? question : { ...question, opciones: [...question.opciones, option()] }
            ),
        [updateQuestion]
    );
    const removeOption = useCallback(
        (key: number, optionKey: number) =>
            updateQuestion(key, (question) =>
                question.opciones.length <= 2
                    ? question
                    : { ...question, opciones: question.opciones.filter((opcion) => opcion.key !== optionKey) }
            ),
        [updateQuestion]
    );

    const save = useCallback(
        async (event: FormEvent<HTMLFormElement>): Promise<TeacherQuiz | null> => {
            event.preventDefault();
            setFormError(null);
            const nextErrors: Record<number, string> = {};
            for (const question of questions) {
                const error = validateQuestion(question);
                if (error) nextErrors[question.key] = error;
            }
            const score = Number(puntaje);
            const scoreError =
                Number.isInteger(score) && score >= 1 && score <= 100 ? undefined : "Escribe un número entre 1 y 100.";
            setErrors(nextErrors);
            setPuntajeError(scoreError);
            if (questions.length === 0) {
                setFormError("Agrega al menos una pregunta.");
                return null;
            }
            if (scoreError || Object.keys(nextErrors).length) {
                setFormError("Revisa los campos marcados.");
                return null;
            }

            const payload: QuizPayload = {
                instrucciones: instrucciones.trim(),
                puntaje_aprobacion: score,
                intentos_maximos: intentos ? Number(intentos) : null,
                mostrar_respuestas: mostrarRespuestas,
                preguntas: questions.map((question) => ({
                    enunciado: question.enunciado.trim(),
                    tipo: question.tipo,
                    explicacion: question.explicacion.trim(),
                    opciones: question.opciones.map((opcion) => ({ texto: opcion.texto.trim(), es_correcta: opcion.es_correcta })),
                })),
            };
            setSaving(true);
            try {
                const quiz = await saveQuiz(courseId, lessonId, payload);
                setExists(true);
                setTotalAttempts(quiz.total_intentos);
                return quiz;
            } catch (err) {
                setFormError(err instanceof ApiError ? err.message : "No fue posible guardar el cuestionario.");
                return null;
            } finally {
                setSaving(false);
            }
        },
        [courseId, lessonId, questions, puntaje, intentos, mostrarRespuestas, instrucciones]
    );

    const remove = useCallback(async (): Promise<boolean> => {
        setFormError(null);
        setDeleting(true);
        try {
            await deleteQuiz(courseId, lessonId);
            return true;
        } catch (err) {
            setFormError(err instanceof ApiError ? err.message : "No fue posible quitar el cuestionario.");
            return false;
        } finally {
            setDeleting(false);
        }
    }, [courseId, lessonId]);

    return {
        loading,
        loadError,
        exists,
        totalAttempts,
        instrucciones,
        puntaje,
        intentos,
        mostrarRespuestas,
        questions,
        errors,
        puntajeError,
        formError,
        saving,
        deleting,
        setInstrucciones,
        setPuntaje,
        setIntentos,
        setMostrarRespuestas,
        addQuestion,
        removeQuestion,
        moveQuestion,
        setText,
        setType,
        setOptionText,
        toggleCorrect,
        addOption,
        removeOption,
        save,
        remove,
    };
}
