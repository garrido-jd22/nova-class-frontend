"use client";

import { useCallback, useId, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
    Bell,
    BellOff,
    BookOpen,
    CheckCheck,
    CircleCheck,
    CircleX,
    Clock,
    FilePenLine,
    Sparkles,
    UserPlus,
    Users,
    type LucideIcon,
} from "lucide-react";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useNotifications } from "@/hooks/use-notifications";
import type { AppNotification, NotificationType } from "@/interfaces/notification.interface";
import { formatRelative } from "@/lib/format";

const ICONS: Record<NotificationType, { icon: LucideIcon; className: string }> = {
    solicitud_docente: { icon: UserPlus, className: "bg-primary-soft text-primary-soft-foreground" },
    curso_nuevo: { icon: Sparkles, className: "bg-primary-soft text-primary-soft-foreground" },
    curso_actualizado: { icon: BookOpen, className: "bg-primary-soft text-primary-soft-foreground" },
    recordatorio_curso: { icon: Clock, className: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
    entrega_revisada: { icon: FilePenLine, className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" },
    inscritos_curso: { icon: Users, className: "bg-primary-soft text-primary-soft-foreground" },
    estudiante_aprobo: { icon: CircleCheck, className: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300" },
    estudiante_reprobo: { icon: CircleX, className: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300" },
    entrega_por_revisar: { icon: FilePenLine, className: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300" },
};

/** Campana de notificaciones con su popover de novedades. */
export default function NotificationsMenu() {
    const router = useRouter();
    const { items, unread, loaded, failed, refresh, markRead, markAllRead } = useNotifications();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const panelId = useId();
    const close = useCallback(() => setOpen(false), []);
    useClickOutside(containerRef, close, open);
    useEscapeKey(close, open);

    const toggle = () => {
        setOpen((prev) => !prev);
        if (!open) refresh();
    };

    const openItem = (item: AppNotification) => {
        markRead(item.id);
        close();
        if (item.enlace) router.push(item.enlace);
    };

    const badge = unread > 9 ? "9+" : String(unread);

    return (
        <div ref={containerRef} className="relative">
            <button
                type="button"
                onClick={toggle}
                aria-expanded={open}
                aria-controls={panelId}
                aria-haspopup="true"
                aria-label={unread ? `Notificaciones, ${unread} sin leer` : "Notificaciones"}
                className="relative w-11 h-11 rounded-full flex items-center justify-center bg-surface border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
                <Bell aria-hidden="true" className="w-5 h-5" strokeWidth={1.8} />
                {unread > 0 && (
                    <span
                        aria-hidden="true"
                        className="absolute -top-1 -right-1 min-w-5 h-5 px-1 rounded-full bg-red-600 text-white text-[11px] font-bold flex items-center justify-center ring-2 ring-background"
                    >
                        {badge}
                    </span>
                )}
            </button>

            {open && (
                <div
                    id={panelId}
                    className="fixed inset-x-3 top-[4.25rem] sm:absolute sm:inset-x-auto sm:right-0 sm:top-full sm:mt-2 sm:w-[24rem] max-h-[min(32rem,calc(100dvh-6rem))] flex flex-col rounded-3xl bg-surface border border-border shadow-[0_18px_45px_rgb(15,23,42,0.18)] motion-safe:animate-dropdown-in overflow-hidden"
                >
                    <div className="flex items-center justify-between gap-3 px-5 pt-4 pb-3 border-b border-border">
                        <div>
                            <p className="text-[16px] font-semibold text-foreground">Notificaciones</p>
                            <p className="text-[12.5px] text-muted">{unread ? `${unread} sin leer` : "Estás al día"}</p>
                        </div>
                        {unread > 0 && (
                            <button
                                type="button"
                                onClick={markAllRead}
                                className="inline-flex items-center gap-1.5 h-9 px-3 rounded-full text-[13px] font-semibold text-primary hover:bg-primary-soft cursor-pointer"
                            >
                                <CheckCheck aria-hidden="true" className="w-4 h-4" /> Marcar leídas
                            </button>
                        )}
                    </div>

                    <div className="overflow-y-auto">
                        {!loaded ? (
                            <div className="p-4 space-y-3">
                                {[0, 1, 2].map((key) => (
                                    <div key={key} className="h-14 rounded-2xl bg-surface-muted animate-pulse" />
                                ))}
                            </div>
                        ) : items.length === 0 ? (
                            <div className="px-6 py-10 flex flex-col items-center text-center">
                                <BellOff aria-hidden="true" className="w-8 h-8 text-muted" strokeWidth={1.6} />
                                <p className="mt-3 text-[15px] font-semibold text-foreground">
                                    {failed ? "No pudimos cargar tus avisos" : "Sin novedades por ahora"}
                                </p>
                                <p className="mt-1 text-[13.5px] text-muted">
                                    {failed ? "Inténtalo de nuevo en un momento." : "Aquí verás cursos nuevos, recordatorios y avisos de tus cursos."}
                                </p>
                            </div>
                        ) : (
                            <ul className="p-2">
                                {items.map((item) => {
                                    const { icon: Icon, className } = ICONS[item.tipo];
                                    const isUnread = !item.leida_en;
                                    return (
                                        <li key={item.id}>
                                            <button
                                                type="button"
                                                onClick={() => openItem(item)}
                                                className={`w-full flex items-start gap-3 p-3 rounded-2xl text-left transition-colors cursor-pointer hover:bg-surface-muted ${
                                                    isUnread ? "bg-primary-soft/35" : ""
                                                }`}
                                            >
                                                <span className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${className}`}>
                                                    <Icon aria-hidden="true" className="w-5 h-5" />
                                                </span>
                                                <span className="min-w-0 flex-1">
                                                    <span className={`block text-[14px] text-foreground break-words ${isUnread ? "font-semibold" : "font-medium"}`}>
                                                        {item.titulo}
                                                    </span>
                                                    {item.mensaje && (
                                                        <span className="block text-[13px] text-muted break-words">{item.mensaje}</span>
                                                    )}
                                                    <span className="block mt-0.5 text-[12px] text-muted">{formatRelative(item.fecha_creacion)}</span>
                                                </span>
                                                {isUnread && (
                                                    <span className="mt-1.5 w-2.5 h-2.5 shrink-0 rounded-full bg-primary">
                                                        <span className="sr-only">Sin leer</span>
                                                    </span>
                                                )}
                                            </button>
                                        </li>
                                    );
                                })}
                            </ul>
                        )}
                    </div>
                </div>
            )}
        </div>
    );
}
