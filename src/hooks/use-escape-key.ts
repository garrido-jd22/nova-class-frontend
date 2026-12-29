"use client";

import { useEffect, useEffectEvent } from "react";

/** Ejecuta `onEscape` al pulsar Esc mientras `enabled` sea verdadero. */
export function useEscapeKey(onEscape: () => void, enabled = true) {
    // Lee siempre la versión más reciente de `onEscape` sin volver a registrar el listener.
    const handleEscape = useEffectEvent(onEscape);

    useEffect(() => {
        if (!enabled) return;
        const onKeyDown = (event: KeyboardEvent) => {
            if (event.key === "Escape") handleEscape();
        };
        document.addEventListener("keydown", onKeyDown);
        return () => document.removeEventListener("keydown", onKeyDown);
    }, [enabled]);
}
