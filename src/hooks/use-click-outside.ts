"use client";

import { useEffect, useEffectEvent, type RefObject } from "react";

/** Ejecuta `onOutside` cuando se hace clic o se toca fuera del elemento. */
export function useClickOutside(
    ref: RefObject<HTMLElement | null>,
    onOutside: () => void,
    enabled = true
) {
    // Lee siempre la versión más reciente de `onOutside` sin volver a registrar el listener.
    const handleOutside = useEffectEvent(onOutside);

    useEffect(() => {
        if (!enabled) return;
        const onPointerDown = (event: PointerEvent) => {
            if (ref.current && !ref.current.contains(event.target as Node)) handleOutside();
        };
        document.addEventListener("pointerdown", onPointerDown);
        return () => document.removeEventListener("pointerdown", onPointerDown);
    }, [ref, enabled]);
}
