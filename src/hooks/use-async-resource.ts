"use client";

import { useEffect, useState } from "react";
import { ApiError } from "@/lib/services/api.service";

/** Carga un recurso al montar (o cuando cambia `key`) y expone datos, error y carga. */
export function useAsyncResource<T>(key: string, load: () => Promise<T>, fallbackError: string) {
    const [state, setState] = useState<{ key: string | null; data: T | null; error: ApiError | null }>({
        key: null,
        data: null,
        error: null,
    });

    useEffect(() => {
        let ignore = false;
        load()
            .then((data) => !ignore && setState({ key, data, error: null }))
            .catch(
                (err) =>
                    !ignore &&
                    setState({
                        key,
                        data: null,
                        error: err instanceof ApiError ? err : new ApiError(0, "ERROR", fallbackError),
                    })
            );
        return () => {
            ignore = true;
        };
        // `load` se recrea en cada render; la clave decide cuándo volver a cargar.
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [key]);

    return { data: state.data, error: state.error, loading: state.key !== key };
}
