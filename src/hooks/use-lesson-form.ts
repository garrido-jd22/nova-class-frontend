"use client";

import { useCallback, useState, type FormEvent } from "react";
import { MAX_RESOURCES } from "@/config/courses";
import type { Lesson, LessonPayload } from "@/interfaces/course.interface";
import type { LessonType } from "@/types/course.types";
import { getYoutubeId } from "@/lib/youtube";
import { validateDuration, validateResourceUrl, validateTitle, validateYoutubeUrl } from "@/lib/validation/courses";

interface ResourceRow {
    key: number;
    titulo: string;
    url: string;
}

interface LessonErrors {
    titulo?: string;
    url_video?: string;
    duracion?: string;
    recursos?: Record<number, string>;
}

let nextKey = 0;
const toRow = (titulo = "", url = ""): ResourceRow => ({ key: nextKey++, titulo, url });

/**
 * Formulario de un elemento del contenido (nuevo o existente). Las lecciones llevan video y
 * materiales; el examen escrito, instrucciones y si los archivos son obligatorios.
 */
export function useLessonForm(
    lesson: Lesson | null,
    type: LessonType,
    onSave: (payload: LessonPayload) => Promise<boolean>
) {
    const isLesson = type === "leccion";
    const [requireFiles, setRequireFiles] = useState(lesson?.adjuntos_obligatorios ?? false);
    const [titulo, setTitulo] = useState(lesson?.titulo ?? "");
    const [contenido, setContenido] = useState(lesson?.contenido ?? "");
    const [videoUrl, setVideoUrl] = useState(lesson?.url_video ?? "");
    const [duracion, setDuracion] = useState(lesson?.duracion_minutos ? String(lesson.duracion_minutos) : "");
    const [recursos, setRecursos] = useState<ResourceRow[]>(
        () => lesson?.recursos.map((recurso) => toRow(recurso.titulo, recurso.url)) ?? []
    );
    const [errors, setErrors] = useState<LessonErrors>({});
    const [submitting, setSubmitting] = useState(false);

    const videoId = getYoutubeId(videoUrl);

    const addResource = useCallback(
        () => setRecursos((prev) => (prev.length >= MAX_RESOURCES ? prev : [...prev, toRow()])),
        []
    );
    const removeResource = useCallback((key: number) => setRecursos((prev) => prev.filter((row) => row.key !== key)), []);
    const changeResource = useCallback((key: number, field: "titulo" | "url", value: string) => {
        setRecursos((prev) => prev.map((row) => (row.key === key ? { ...row, [field]: value } : row)));
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const filled = isLesson ? recursos.filter((row) => row.titulo.trim() || row.url.trim()) : [];
            const resourceErrors: Record<number, string> = {};
            for (const row of filled) {
                const error = row.titulo.trim() ? validateResourceUrl(row.url) : "Escribe un nombre para el material.";
                if (error) resourceErrors[row.key] = error;
            }
            const nextErrors: LessonErrors = {
                titulo: validateTitle(titulo),
                url_video: isLesson ? validateYoutubeUrl(videoUrl) : undefined,
                duracion: validateDuration(duracion),
                recursos: Object.keys(resourceErrors).length ? resourceErrors : undefined,
            };
            setErrors(nextErrors);
            if (Object.values(nextErrors).some(Boolean)) return;

            setSubmitting(true);
            await onSave({
                ...(lesson ? {} : { tipo: type }),
                titulo: titulo.trim(),
                contenido,
                url_video: isLesson ? videoUrl.trim() || null : null,
                duracion_minutos: duracion.trim() ? Number(duracion) : null,
                recursos: filled.map((row) => ({ titulo: row.titulo.trim(), url: row.url.trim() })),
                ...(type === "examen_escrito" ? { adjuntos_obligatorios: requireFiles } : {}),
            });
            setSubmitting(false);
        },
        [lesson, type, isLesson, titulo, contenido, videoUrl, duracion, recursos, requireFiles, onSave]
    );

    return {
        titulo,
        contenido,
        videoUrl,
        duracion,
        recursos,
        requireFiles,
        setRequireFiles,
        errors,
        submitting,
        videoId,
        setTitulo,
        setContenido,
        setVideoUrl,
        setDuracion,
        addResource,
        removeResource,
        changeResource,
        handleSubmit,
    };
}
