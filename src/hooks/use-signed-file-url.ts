"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/services/api.service";
import { getLessonFileUrl } from "@/lib/services/lesson-files.service";

interface SignedUrlState {
    key: string;
    url: string | null;
    error: string | null;
}

/**
 * URL firmada de un material o video. Se pide solo cuando hace falta (`enabled`) y de nuevo
 * con `refresh()` si venció mientras la página seguía abierta.
 */
export function useSignedFileUrl(fileId: string, enabled: boolean) {
    const [version, setVersion] = useState(0);
    const [state, setState] = useState<SignedUrlState>({ key: "", url: null, error: null });
    const key = `${fileId}:${version}`;

    useEffect(() => {
        if (!enabled) return;
        let active = true;
        getLessonFileUrl(fileId)
            .then((signed) => {
                if (active) setState({ key, url: signed.url, error: null });
            })
            .catch((err: unknown) => {
                if (active) {
                    const message = err instanceof ApiError ? err.message : "No fue posible abrir el archivo.";
                    setState({ key, url: null, error: message });
                }
            });
        return () => {
            active = false;
        };
    }, [fileId, enabled, key]);

    // Mientras llega la URL nueva se conserva la anterior, así el video no parpadea.
    const current = state.key === key;
    return {
        url: state.url,
        error: current ? state.error : null,
        loading: enabled && !current,
        refresh: () => setVersion((value) => value + 1),
    };
}
