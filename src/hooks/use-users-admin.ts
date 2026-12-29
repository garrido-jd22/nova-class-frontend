"use client";

import { useCallback, useEffect, useState } from "react";
import { SEARCH_DEBOUNCE_MS, USERS_PAGE_SIZE } from "@/config/admin";
import type { UpdateUserPayload, UserPage } from "@/interfaces/user.interface";
import { ApiError } from "@/lib/services/api.service";
import { listUsers, updateUser } from "@/lib/services/users.service";
import type { UserRole } from "@/types/user.types";
import { useDebouncedValue } from "./use-debounced-value";

/** Estado del listado de usuarios: filtros, paginación, carga y cambios por fila. */
export function useUsersAdmin() {
    const [search, setSearch] = useState("");
    const [role, setRole] = useState<UserRole | "">("");
    const [page, setPage] = useState(1);
    const [data, setData] = useState<UserPage | null>(null);
    // Clave de la consulta ya respondida: si no coincide con la actual, está cargando (estado derivado).
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [savingId, setSavingId] = useState<string | null>(null);

    const debouncedSearch = useDebouncedValue(search, SEARCH_DEBOUNCE_MS);
    const queryKey = `${page}|${role}|${debouncedSearch}`;
    const loading = loadedKey !== queryKey;

    useEffect(() => {
        let ignore = false;
        listUsers({ page, pageSize: USERS_PAGE_SIZE, role, search: debouncedSearch })
            .then((result) => {
                if (ignore) return;
                setData(result);
                setError(null);
            })
            .catch((err) => !ignore && setError(err instanceof ApiError ? err.message : "No fue posible cargar los usuarios."))
            .finally(() => !ignore && setLoadedKey(queryKey));
        return () => {
            ignore = true;
        };
    }, [page, role, debouncedSearch, queryKey]);

    const changeSearch = useCallback((value: string) => {
        setSearch(value);
        setPage(1);
    }, []);

    const changeRole = useCallback((value: UserRole | "") => {
        setRole(value);
        setPage(1);
    }, []);

    const saveUser = useCallback(async (id: string, payload: UpdateUserPayload) => {
        setSavingId(id);
        setError(null);
        try {
            const updated = await updateUser(id, payload);
            setData((prev) =>
                prev ? { ...prev, elementos: prev.elementos.map((user) => (user.id === id ? updated : user)) } : prev
            );
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "No fue posible guardar el cambio.");
        } finally {
            setSavingId(null);
        }
    }, []);

    const totalPages = data ? Math.max(1, Math.ceil(data.total / data.tamano_pagina)) : 1;

    return { search, role, page, totalPages, data, loading, error, savingId, changeSearch, changeRole, setPage, saveUser };
}
