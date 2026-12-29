"use client";

import { useCallback, useId, useRef, useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";
import { NAV_ITEMS } from "@/config/navigation";
import { ROUTES } from "@/config/routes";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useEscapeKey } from "@/hooks/use-escape-key";

export default function MobileMenu() {
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const panelId = useId();

    const close = useCallback(() => setOpen(false), []);
    useClickOutside(containerRef, close, open);
    useEscapeKey(close, open);

    return (
        <div ref={containerRef} className="lg:hidden">
            <button
                type="button"
                aria-label={open ? "Cerrar menú" : "Abrir menú"}
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpen((prev) => !prev)}
                className="w-9 h-9 rounded-full flex items-center justify-center border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
            >
                {open ? <X className="w-4 h-4" strokeWidth={1.8} /> : <Menu className="w-4 h-4" strokeWidth={1.8} />}
            </button>

            {open && (
                <div
                    id={panelId}
                    className="absolute top-full inset-x-0 mt-2 p-2 rounded-3xl bg-surface border border-border shadow-[0_18px_45px_rgb(15,23,42,0.18)] motion-safe:animate-dropdown-in"
                >
                    <nav aria-label="Navegación mobile">
                        <ul className="flex flex-col">
                            {NAV_ITEMS.map((item) => (
                                <li key={item.href}>
                                    <Link
                                        href={item.href}
                                        onClick={close}
                                        className="block px-4 py-3 rounded-2xl text-[16px] font-medium text-foreground hover:bg-surface-muted hover:text-primary transition-colors"
                                    >
                                        {item.label}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </nav>

                    <div className="sm:hidden mt-2 grid grid-cols-2 gap-2">
                        <Link
                            href={ROUTES.login}
                            onClick={close}
                            className="h-11 rounded-full flex items-center justify-center text-[15px] font-semibold text-foreground border border-border hover:border-primary hover:text-primary transition-colors"
                        >
                            Iniciar sesión
                        </Link>
                        <Link
                            href={ROUTES.register}
                            onClick={close}
                            className="h-11 rounded-full flex items-center justify-center text-[15px] font-semibold text-primary-foreground bg-primary hover:bg-primary-hover transition-colors"
                        >
                            Crear cuenta
                        </Link>
                    </div>
                </div>
            )}
        </div>
    );
}
