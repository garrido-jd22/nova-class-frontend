"use client";

import { useState, type FormEvent } from "react";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import FormTextarea from "@/components/ui/form-textarea";
import type { ModulePayload } from "@/interfaces/course.interface";
import { validateTitle } from "@/lib/validation/courses";

interface ModuleFormProps {
    initial?: ModulePayload;
    submitLabel: string;
    onSave: (payload: ModulePayload) => Promise<boolean>;
    onCancel?: () => void;
}

/** Título y descripción de un módulo. Se limpia tras crear uno nuevo. */
export default function ModuleForm({ initial, submitLabel, onSave, onCancel }: ModuleFormProps) {
    const [titulo, setTitulo] = useState(initial?.titulo ?? "");
    const [descripcion, setDescripcion] = useState(initial?.descripcion ?? "");
    const [error, setError] = useState<string | undefined>();
    const [submitting, setSubmitting] = useState(false);

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const titleError = validateTitle(titulo);
        setError(titleError);
        if (titleError) return;
        setSubmitting(true);
        const ok = await onSave({ titulo: titulo.trim(), descripcion: descripcion.trim() });
        setSubmitting(false);
        if (ok && !initial) {
            setTitulo("");
            setDescripcion("");
        }
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-4">
            <FormField
                label="Título del módulo"
                value={titulo}
                onChange={(event) => {
                    setTitulo(event.target.value);
                    setError(undefined);
                }}
                error={error}
                maxLength={150}
                placeholder="Ej. Módulo 1. Fundamentos"
            />
            <FormTextarea
                label="Descripción (opcional)"
                value={descripcion}
                onChange={(event) => setDescripcion(event.target.value)}
                rows={2}
                maxLength={2000}
            />
            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                {onCancel && (
                    <Button variant="secondary" onClick={onCancel} disabled={submitting}>
                        Cancelar
                    </Button>
                )}
                <Button type="submit" loading={submitting}>
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}
