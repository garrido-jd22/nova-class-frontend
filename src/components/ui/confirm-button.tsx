"use client";

import { useState, type ReactNode } from "react";
import Button from "./button";

interface ConfirmButtonProps {
    label: ReactNode;
    confirmLabel?: string;
    question?: string;
    disabled?: boolean;
    onConfirm: () => void;
    className?: string;
    size?: "sm" | "md";
    ariaLabel?: string;
}

/** Acción destructiva en dos pasos, sin ventanas emergentes del navegador. */
export default function ConfirmButton({
    label,
    confirmLabel = "Sí, eliminar",
    question = "¿Seguro?",
    disabled,
    onConfirm,
    className = "",
    size = "sm",
    ariaLabel,
}: ConfirmButtonProps) {
    const [asking, setAsking] = useState(false);

    if (!asking) {
        return (
            <Button
                variant="danger"
                size={size}
                disabled={disabled}
                onClick={() => setAsking(true)}
                className={className}
                aria-label={ariaLabel}
                title={ariaLabel}
            >
                {label}
            </Button>
        );
    }

    return (
        <span className="inline-flex flex-wrap items-center gap-2" role="group" aria-label={question}>
            <span className="text-[13.5px] text-muted">{question}</span>
            <Button variant="secondary" size="sm" onClick={() => setAsking(false)}>
                No
            </Button>
            <Button
                variant="danger"
                size="sm"
                disabled={disabled}
                onClick={() => {
                    setAsking(false);
                    onConfirm();
                }}
            >
                {confirmLabel}
            </Button>
        </span>
    );
}
