"use client";

import { useSyncExternalStore } from "react";
import { CircleAlert, CircleCheck, Info, X } from "lucide-react";
import {
    dismissToast,
    getServerToasts,
    getToasts,
    holdToast,
    releaseToast,
    subscribeToToasts,
    type ToastTone,
} from "@/lib/stores/toast.store";

/** Cada tipo con su color de fondo lleno, para que el aviso se note. El texto blanco cumple contraste AA. */
const TONES: Record<ToastTone, { box: string; title: string; Icon: typeof CircleAlert }> = {
    success: {
        box: "bg-emerald-600 shadow-emerald-900/25 dark:bg-emerald-600",
        title: "Listo",
        Icon: CircleCheck,
    },
    error: {
        box: "bg-red-600 shadow-red-900/25 dark:bg-red-600",
        title: "Algo salió mal",
        Icon: CircleAlert,
    },
    info: {
        box: "bg-primary shadow-slate-900/25",
        title: "Aviso",
        Icon: Info,
    },
};

/** Avisos centrados arriba. Va una sola vez en el layout raíz. */
export default function Toaster() {
    const toasts = useSyncExternalStore(subscribeToToasts, getToasts, getServerToasts);

    return (
        <div
            aria-live="polite"
            aria-relevant="additions"
            className="fixed top-3 sm:top-5 inset-x-0 z-[100] flex flex-col items-center gap-2.5 px-3 pointer-events-none"
        >
            {toasts.map((item) => {
                const { box, title, Icon } = TONES[item.tone];
                return (
                    <div
                        key={item.id}
                        role={item.tone === "error" ? "alert" : "status"}
                        onMouseEnter={() => holdToast(item.id)}
                        onMouseLeave={() => releaseToast(item.id)}
                        onFocus={() => holdToast(item.id)}
                        onBlur={() => releaseToast(item.id)}
                        className={`${item.leaving ? "toast-leave" : "toast-enter"} ${item.paused ? "toast-paused" : ""} relative overflow-hidden pointer-events-auto w-full max-w-md flex items-start gap-3 pl-4 pr-2 pt-3 pb-3.5 rounded-2xl text-white shadow-xl ${box}`}
                    >
                        <span className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-full bg-white/20">
                            <Icon aria-hidden="true" className="w-5 h-5" />
                        </span>
                        <div className="flex-1 min-w-0 py-0.5">
                            <p className="text-[14.5px] font-semibold leading-tight">{title}</p>
                            <p className="mt-0.5 text-[14px] leading-snug text-white/95">{item.message}</p>
                        </div>
                        <button
                            type="button"
                            onClick={() => dismissToast(item.id)}
                            aria-label="Cerrar aviso"
                            className="w-8 h-8 shrink-0 inline-flex items-center justify-center rounded-lg text-white/85 hover:text-white hover:bg-white/20 cursor-pointer"
                        >
                            <X aria-hidden="true" className="w-4 h-4" />
                        </button>
                        <span
                            key={item.round}
                            aria-hidden="true"
                            className="toast-timer absolute left-0 bottom-0 h-1 w-full bg-white/45"
                            style={{ animationDuration: `${item.duration}ms` }}
                        />
                    </div>
                );
            })}
        </div>
    );
}
