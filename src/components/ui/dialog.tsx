"use client";

import { useEffect, useRef, type ReactNode } from "react";
import { X } from "lucide-react";

interface DialogProps {
    open: boolean;
    title: string;
    onClose: () => void;
    children: ReactNode;
}

/**
 * Ventana modal accesible con el <dialog> nativo (foco atrapado y Esc incluidos).
 * En móvil ocupa toda la pantalla; desde `sm` es una tarjeta centrada.
 */
export default function Dialog({ open, title, onClose, children }: DialogProps) {
    const ref = useRef<HTMLDialogElement>(null);

    useEffect(() => {
        const dialog = ref.current;
        if (!dialog) return;
        if (open && !dialog.open) dialog.showModal();
        if (!open && dialog.open) dialog.close();
    }, [open]);

    return (
        <dialog
            ref={ref}
            onClose={onClose}
            onCancel={(event) => {
                event.preventDefault();
                onClose();
            }}
            aria-labelledby="dialog-titulo"
            className="m-0 sm:m-auto w-full h-full max-w-none max-h-none sm:h-auto sm:max-h-[90vh] sm:max-w-2xl sm:rounded-3xl bg-surface text-foreground border-0 sm:border sm:border-border p-0 backdrop:bg-slate-950/50 backdrop:backdrop-blur-[2px]"
        >
            {open && (
                <div className="flex flex-col h-full sm:max-h-[90vh]">
                    <div className="flex items-center justify-between gap-3 px-5 sm:px-7 py-4 border-b border-border">
                        <h2 id="dialog-titulo" className="text-lg font-semibold">
                            {title}
                        </h2>
                        <button
                            type="button"
                            onClick={onClose}
                            aria-label="Cerrar"
                            className="w-9 h-9 rounded-full flex items-center justify-center text-muted hover:text-primary hover:bg-surface-muted cursor-pointer"
                        >
                            <X aria-hidden="true" className="w-5 h-5" />
                        </button>
                    </div>
                    <div className="flex-1 overflow-y-auto px-5 sm:px-7 py-5">{children}</div>
                </div>
            )}
        </dialog>
    );
}
