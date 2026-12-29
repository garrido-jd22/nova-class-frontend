"use client";

import { useCallback, useEffect, useState } from "react";
import { SEARCH_DEBOUNCE_MS } from "@/config/admin";
import type { CatalogPage } from "@/interfaces/course.interface";
import { ApiError } from "@/lib/services/api.service";
import { listCatalog } from "@/lib/services/catalog.service";
import { useDebouncedValue } from "./use-debounced-value";

/** Catálogo con búsqueda y paginación. */
export function useCatalog() {
    const [search, setSearch] = useState("");
    const [page, setPage] = useState(1);
    const [data, setData] = useState<CatalogPage | null>(null);
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);

    const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);
    const queryKey = `${page}|${debouncedSearch}`;
    const loading = loadedKey !== queryKey;

    useEffect(() => {
        let ignore = false;
        listCatalog(debouncedSearch, page)
            .then((result) => {
                if (ignore) return;
                setData(result);
                setError(null);
            })
            .catch((err) => !ignore && setError(err instanceof ApiError ? err.message : "No fue posible cargar el catálogo."))
            .finally(() => !ignore && setLoadedKey(queryKey));
        return () => {
            ignore = true;
        };
    }, [page, debouncedSearch, queryKey]);

    const changeSearch = useCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, []);

    const totalPages = data ? Math.max(1, Math.ceil(data.total / data.tamano_pagina)) : 1;
    return { search, page, totalPages, data, loading, error, changeSearch, setPage };
}
