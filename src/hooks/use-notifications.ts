"use client";

import { useCallback, useEffect, useState } from "react";
import type { AppNotification } from "@/interfaces/notification.interface";
import { listNotifications, markAllNotificationsRead, markNotificationRead } from "@/lib/services/notifications.service";

/** Cada cuánto se buscan avisos nuevos mientras la pestaña está visible. */
const POLL_MS = 60_000;

/** Avisos de la campana: se cargan al entrar, cada minuto y al volver a la pestaña. */
export function useNotifications() {
    const [items, setItems] = useState<AppNotification[]>([]);
    const [unread, setUnread] = useState(0);
    const [loaded, setLoaded] = useState(false);
    const [failed, setFailed] = useState(false);

    const refresh = useCallback(async () => {
        try {
            const data = await listNotifications();
            setItems(data.elementos);
            setUnread(data.no_leidas);
            setFailed(false);
        } catch {
            setFailed(true);
        } finally {
            setLoaded(true);
        }
    }, []);

    useEffect(() => {
        // La primera carga y las siguientes llegan desde temporizadores, no en el render.
        const first = setTimeout(refresh, 0);
        const timer = setInterval(() => {
            if (document.visibilityState === "visible") refresh();
        }, POLL_MS);
        const onVisible = () => document.visibilityState === "visible" && refresh();
        document.addEventListener("visibilitychange", onVisible);
        return () => {
            clearTimeout(first);
            clearInterval(timer);
            document.removeEventListener("visibilitychange", onVisible);
        };
    }, [refresh]);

    const markRead = useCallback(async (id: string) => {
        let changed = false;
        setItems((prev) =>
            prev.map((item) => {
                if (item.id !== id || item.leida_en) return item;
                changed = true;
                return { ...item, leida_en: new Date().toISOString() };
            })
        );
        if (changed) setUnread((prev) => Math.max(0, prev - 1));
        try {
            await markNotificationRead(id);
        } catch {
            // Si falla, se corrige en la próxima actualización.
        }
    }, []);

    const markAllRead = useCallback(async () => {
        const now = new Date().toISOString();
        setItems((prev) => prev.map((item) => (item.leida_en ? item : { ...item, leida_en: now })));
        setUnread(0);
        try {
            await markAllNotificationsRead();
        } catch {
            refresh();
        }
    }, [refresh]);

    return { items, unread, loaded, failed, refresh, markRead, markAllRead };
}
