"use client";

import { useId, useState, type FormEvent, type ReactNode } from "react";
import Button from "@/components/ui/button";

export const MAX_MESSAGE_LENGTH = 3000;

interface MessageComposerProps {
    label: string;
    placeholder?: string;
    submitLabel: string;
    initialText?: string;
    /** Encima del área de texto (por ejemplo, elegir entre comentario y pregunta). */
    header?: ReactNode;
    autoFocus?: boolean;
    onSubmit: (text: string) => Promise<boolean>;
    onCancel?: () => void;
}

/** Área de texto con su botón. Se limpia sola cuando el envío sale bien. */
export default function MessageComposer({
    label,
    placeholder,
    submitLabel,
    initialText = "",
    header,
    autoFocus,
    onSubmit,
    onCancel,
}: MessageComposerProps) {
    const id = useId();
    const [text, setText] = useState(initialText);
    const [sending, setSending] = useState(false);
    const [error, setError] = useState<string | null>(null);

    const submit = async (event: FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const value = text.trim();
        if (value.length < 2) {
            setError("Escribe al menos 2 caracteres.");
            return;
        }
        setError(null);
        setSending(true);
        const ok = await onSubmit(value);
        setSending(false);
        if (ok && !initialText) setText("");
    };

    return (
        <form noValidate onSubmit={submit} className="space-y-2">
            {header}
            <label htmlFor={id} className="sr-only">
                {label}
            </label>
            <textarea
                id={id}
                value={text}
                onChange={(event) => {
                    setText(event.target.value);
                    if (error) setError(null);
                }}
                rows={3}
                maxLength={MAX_MESSAGE_LENGTH}
                placeholder={placeholder}
                autoFocus={autoFocus}
                aria-invalid={error ? true : undefined}
                aria-describedby={error ? `${id}-error` : undefined}
                className={`w-full px-4 py-3 rounded-xl bg-surface text-foreground text-[15px] leading-relaxed border outline-none transition-colors resize-y placeholder:text-muted/70 focus:border-primary focus:ring-3 focus:ring-primary/15 ${
                    error ? "border-red-500" : "border-border"
                }`}
            />
            <div className="flex flex-wrap items-center justify-end gap-2">
                {error && (
                    <p id={`${id}-error`} role="alert" className="mr-auto text-[13.5px] text-red-600 dark:text-red-400">
                        {error}
                    </p>
                )}
                {onCancel && (
                    <Button type="button" variant="secondary" size="sm" onClick={onCancel}>
                        Cancelar
                    </Button>
                )}
                <Button type="submit" size="sm" loading={sending}>
                    {submitLabel}
                </Button>
            </div>
        </form>
    );
}
