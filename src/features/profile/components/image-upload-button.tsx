"use client";

import { useId, useRef, type ReactNode } from "react";
import { LoaderCircle } from "lucide-react";
import { IMAGE_ACCEPT } from "@/config/profile";

interface ImageUploadButtonProps {
    label: string;
    icon: ReactNode;
    busy: boolean;
    disabled?: boolean;
    onFile: (file: File | null) => void;
    /** Solo icono (botón redondo sobre la foto). */
    iconOnly?: boolean;
}

/** Botón que abre el selector de imágenes. El input de archivo queda oculto pero accesible. */
export default function ImageUploadButton({ label, icon, busy, disabled, onFile, iconOnly = false }: ImageUploadButtonProps) {
    const inputId = useId();
    const inputRef = useRef<HTMLInputElement>(null);

    return (
        <>
            <input
                ref={inputRef}
                id={inputId}
                type="file"
                accept={IMAGE_ACCEPT}
                className="sr-only"
                tabIndex={-1}
                aria-hidden="true"
                onChange={(event) => {
                    onFile(event.target.files?.[0] ?? null);
                    // Permite volver a elegir el mismo archivo.
                    event.target.value = "";
                }}
            />
            <button
                type="button"
                onClick={() => inputRef.current?.click()}
                disabled={busy || disabled}
                aria-label={iconOnly ? label : undefined}
                title={iconOnly ? label : undefined}
                className={
                    iconOnly
                        ? "w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center bg-surface text-foreground border border-border shadow-md hover:text-primary cursor-pointer disabled:opacity-60"
                        : "inline-flex items-center gap-2 h-9 px-4 rounded-full bg-surface/90 backdrop-blur text-[14px] font-semibold text-foreground border border-border shadow-sm hover:text-primary cursor-pointer disabled:opacity-60"
                }
            >
                {busy ? <LoaderCircle aria-hidden="true" className="w-4 h-4 animate-spin" /> : icon}
                {!iconOnly && label}
            </button>
        </>
    );
}
