"use client";

import { useCallback, useEffect, useId, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Menu, X } from "lucide-react";
import Logo from "@/components/ui/logo";
import { useEscapeKey } from "@/hooks/use-escape-key";
import type { UserRole } from "@/types/user.types";
import SidebarNav from "./sidebar-nav";

interface MobileSidebarProps {
    role: UserRole;
    name: string;
    photoUrl: string | null;
}

/** Lo que dura la salida del panel (igual que `animate-slide-out-left`). */
const CLOSE_MS = 220;

/** En móvil y tablet el menú lateral se abre como panel deslizante desde la izquierda, y sale igual. */
export default function MobileSidebar(props: MobileSidebarProps) {
    const [open, setOpen] = useState(false);
    const [closing, setClosing] = useState(false);
    const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
    const panelId = useId();

    const close = useCallback(() => {
        setClosing(true);
        if (closeTimer.current) clearTimeout(closeTimer.current);
        // Con movimiento reducido no hay animación: se cierra enseguida.
        const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        closeTimer.current = setTimeout(
            () => {
                setOpen(false);
                setClosing(false);
            },
            reduced ? 0 : CLOSE_MS
        );
    }, []);
    useEscapeKey(close, open && !closing);

    useEffect(() => () => {
        if (closeTimer.current) clearTimeout(closeTimer.current);
    }, []);

    useEffect(() => {
        if (!open) return;
        const previous = document.body.style.overflow;
        document.body.style.overflow = "hidden";
        return () => {
            document.body.style.overflow = previous;
        };
    }, [open]);

    return (
        <div className="lg:hidden">
            <button
                type="button"
                aria-label="Abrir menú"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen(true)}
                className="w-10 h-10 rounded-full flex items-center justify-center bg-surface border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
                <Menu aria-hidden="true" className="w-5 h-5" strokeWidth={1.8} />
            </button>

            {/* Va al <body>: el header tiene desenfoque y encerraría al panel fijo. */}
            {open &&
                createPortal(
                    <div className="fixed inset-0 z-50 lg:hidden">
                        <div
                            aria-hidden="true"
                            onClick={close}
                            className={`absolute inset-0 bg-slate-950/40 backdrop-blur-[2px] ${
                                closing ? "motion-safe:animate-fade-out" : "motion-safe:animate-fade-in"
                            }`}
                        />
                        <div
                            id={panelId}
                            role="dialog"
                            aria-modal="true"
                            aria-label="Menú"
                            className={`absolute inset-y-0 left-0 w-[min(20rem,86vw)] flex flex-col px-4 py-5 bg-background border-r border-border shadow-2xl ${
                                closing ? "motion-safe:animate-slide-out-left" : "motion-safe:animate-slide-in-left"
                            }`}
                        >
                            <div className="flex items-center justify-between gap-3 px-2 pb-6">
                                <Logo />
                                <button
                                    type="button"
                                    aria-label="Cerrar menú"
                                    onClick={close}
                                    autoFocus
                                    className="w-10 h-10 rounded-full flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary cursor-pointer"
                                >
                                    <X aria-hidden="true" className="w-5 h-5" strokeWidth={1.8} />
                                </button>
                            </div>
                            <SidebarNav {...props} onNavigate={close} />
                        </div>
                    </div>,
                    document.body,
                )}
        </div>
    );
}
