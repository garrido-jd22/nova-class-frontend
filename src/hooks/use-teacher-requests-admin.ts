"use client";

import { useCallback, useEffect, useState } from "react";
import type { TeacherRequestPage } from "@/interfaces/teacher-request.interface";
import { ApiError } from "@/lib/services/api.service";
import { listTeacherRequests, resolveTeacherRequest } from "@/lib/services/teacher-requests.service";
import type { TeacherRequestStatus } from "@/types/teacher-request.types";
import { toast } from "@/lib/stores/toast.store";

/** Listado de solicitudes de docente para el administrador, con aprobar y rechazar. */
export function useTeacherRequestsAdmin() {
    const [status, setStatus] = useState<TeacherRequestStatus | "">("pendiente");
    const [page, setPage] = useState(1);
    const [data, setData] = useState<TeacherRequestPage | null>(null);
    const [loadedKey, setLoadedKey] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [savingId, setSavingId] = useState<string | null>(null);
    const [reloadToken, setReloadToken] = useState(0);

    const queryKey = `${status}|${page}|${reloadToken}`;
    const loading = loadedKey !== queryKey;

    useEffect(() => {
        let ignore = false;
        listTeacherRequests(status, page)
            .then((result) => {
                if (ignore) return;
                setData(result);
                setError(null);
            })
            .catch((err) => !ignore && setError(err instanceof ApiError ? err.message : "No fue posible cargar las solicitudes."))
            .finally(() => !ignore && setLoadedKey(queryKey));
        return () => {
            ignore = true;
        };
    }, [status, page, queryKey]);

    const changeStatus = useCallback((value: TeacherRequestStatus | "") => {
        setStatus(value);
        setPage(1);
    }, []);

    const resolve = useCallback(async (id: string, approve: boolean, comment: string) => {
        setSavingId(id);
        setError(null);
        try {
            const result = await resolveTeacherRequest(id, approve, comment);
            toast.success(
                approve
                    ? `${result.usuario.nombre_completo} ahora es docente. Le enviamos un correo.`
                    : `Rechazaste la solicitud de ${result.usuario.nombre_completo}. Le enviamos un correo.`
            );
            setReloadToken((value) => value + 1);
        } catch (err) {
            toast.error(err instanceof ApiError ? err.message : "No fue posible guardar la decisión.");
        } finally {
            setSavingId(null);
        }
    }, []);

    const totalPages = data ? Math.max(1, Math.ceil(data.total / data.tamano_pagina)) : 1;

    return { status, page, totalPages, data, loading, error, savingId, changeStatus, setPage, resolve };
}
