"use client";

import { useCallback, useState, type FormEvent } from "react";
import { SUBMISSION_LIMITS } from "@/config/courses";
import type { Classroom } from "@/interfaces/learning.interface";
import { ApiError } from "@/lib/services/api.service";
import { submitExam } from "@/lib/services/submissions.service";
import { toast } from "@/lib/stores/toast.store";

const extensionOf = (name: string) => name.split(".").pop()?.toLowerCase() ?? "";

/** Formulario de entrega de un examen escrito: texto y archivos Word o PDF. */
export function useWrittenExam(
    courseId: string,
    lessonId: string,
    requireFiles: boolean,
    onSubmitted: (classroom: Classroom) => void
) {
    const [text, setText] = useState("");
    const [files, setFiles] = useState<File[]>([]);
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const addFiles = useCallback((list: FileList | null) => {
        if (!list) return;
        const incoming = Array.from(list);
        const invalid = incoming.find((file) => !(SUBMISSION_LIMITS.extensions as readonly string[]).includes(extensionOf(file.name)));
        if (invalid) {
            setError(`«${invalid.name}» no es un PDF ni un documento de Word.`);
            return;
        }
        const heavy = incoming.find((file) => file.size > SUBMISSION_LIMITS.maxFileMb * 1024 * 1024);
        if (heavy) {
            setError(`«${heavy.name}» pesa más de ${SUBMISSION_LIMITS.maxFileMb} MB.`);
            return;
        }
        setError(null);
        setFiles((prev) => {
            const next = [...prev, ...incoming.filter((file) => !prev.some((item) => item.name === file.name && item.size === file.size))];
            if (next.length > SUBMISSION_LIMITS.maxFiles) {
                setError(`Puedes adjuntar como máximo ${SUBMISSION_LIMITS.maxFiles} archivos.`);
                return prev;
            }
            return next;
        });
    }, []);

    const removeFile = useCallback((index: number) => setFiles((prev) => prev.filter((_, position) => position !== index)), []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (requireFiles && files.length === 0) {
                setError("Este examen pide adjuntar al menos un archivo Word o PDF.");
                return;
            }
            if (!text.trim() && files.length === 0) {
                setError("Escribe tu respuesta o adjunta un archivo.");
                return;
            }
            setError(null);
            setSubmitting(true);
            try {
                const classroom = await submitExam(courseId, lessonId, text, files);
                setText("");
                setFiles([]);
                toast.success("¡Entrega enviada! Te avisaremos cuando el docente la revise.");
                onSubmitted(classroom);
            } catch (err) {
                setError(err instanceof ApiError ? err.message : "No fue posible enviar tu entrega.");
            } finally {
                setSubmitting(false);
            }
        },
        [courseId, lessonId, requireFiles, text, files, onSubmitted]
    );

    return { text, setText, files, addFiles, removeFile, error, submitting, handleSubmit };
}
