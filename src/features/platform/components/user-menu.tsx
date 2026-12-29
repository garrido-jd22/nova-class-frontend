"use client";

import { useCallback, useId, useRef, useState } from "react";
import Link from "next/link";
import { ChevronDown, LogOut, UserRound, UserRoundPen } from "lucide-react";
import Avatar from "@/components/ui/avatar";
import { isLearner, ROLE_LABELS } from "@/config/roles";
import { ROUTES } from "@/config/routes";
import { useClickOutside } from "@/hooks/use-click-outside";
import { useEscapeKey } from "@/hooks/use-escape-key";
import { useLogout } from "@/hooks/use-logout";
import type { UserRole } from "@/types/user.types";

interface UserMenuProps {
    id: string;
    name: string;
    email: string;
    role: UserRole;
    photoUrl: string | null;
}

const ITEM =
    "w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-[14.5px] font-medium text-foreground hover:bg-surface-muted hover:text-primary transition-colors cursor-pointer disabled:opacity-60";

/** Popover del perfil: datos de la cuenta, accesos al perfil y cierre de sesión. */
export default function UserMenu({ id, name, email, role, photoUrl }: UserMenuProps) {
    const { pending, handleLogout } = useLogout();
    const [open, setOpen] = useState(false);
    const containerRef = useRef<HTMLDivElement>(null);
    const panelId = useId();
    const close = useCallback(() => setOpen(false), []);
    useClickOutside(containerRef, close, open);
    useEscapeKey(close, open);
    const hasPublicProfile = !isLearner(role);

    return (
        <div ref={containerRef} className="relative">
            <button
                type="button"
                onClick={() => setOpen((prev) => !prev)}
                aria-expanded={open}
                aria-controls={panelId}
                aria-haspopup="true"
                className="flex items-center gap-2.5 h-11 pl-1 pr-1 sm:pr-2.5 rounded-full bg-surface border border-border hover:border-primary transition-colors cursor-pointer"
            >
                <Avatar name={name} src={photoUrl} />
                <span className="hidden sm:flex flex-col items-start leading-tight max-w-40">
                    <span className="text-[14px] font-semibold text-foreground truncate max-w-full">{name}</span>
                    <span className="text-[12.5px] text-muted">{ROLE_LABELS[role]}</span>
                </span>
                <ChevronDown
                    aria-hidden="true"
                    className={`hidden sm:block w-4 h-4 text-muted transition-transform ${open ? "rotate-180" : ""}`}
                />
                <span className="sr-only">Menú de la cuenta</span>
            </button>

            {open && (
                <div
                    id={panelId}
                    className="absolute right-0 top-full mt-2 w-[min(18rem,calc(100vw-2rem))] p-2 rounded-3xl bg-surface border border-border shadow-[0_18px_45px_rgb(15,23,42,0.18)] motion-safe:animate-dropdown-in"
                >
                    <div className="flex items-center gap-3 px-3 pt-2 pb-3 border-b border-border">
                        <Avatar name={name} src={photoUrl} size="md" />
                        <div className="min-w-0">
                            <p className="text-[15px] font-semibold text-foreground truncate">{name}</p>
                            <p className="text-[13px] text-muted truncate">{email}</p>
                            <p className="text-[12.5px] font-medium text-primary">{ROLE_LABELS[role]}</p>
                        </div>
                    </div>
                    <nav aria-label="Cuenta" className="pt-2 flex flex-col">
                        <Link href={ROUTES.profile} onClick={close} className={ITEM}>
                            <UserRoundPen aria-hidden="true" className="w-4 h-4" strokeWidth={1.8} /> Editar mi perfil
                        </Link>
                        {hasPublicProfile && (
                            <Link href={ROUTES.publicProfile(id)} onClick={close} className={ITEM}>
                                <UserRound aria-hidden="true" className="w-4 h-4" strokeWidth={1.8} /> Ver mi perfil público
                            </Link>
                        )}
                        <button type="button" onClick={handleLogout} disabled={pending} className={`${ITEM} mt-1 border-t border-border rounded-t-none`}>
                            <LogOut aria-hidden="true" className="w-4 h-4" strokeWidth={1.8} />
                            {pending ? "Cerrando sesión…" : "Cerrar sesión"}
                        </button>
                    </nav>
                </div>
            )}
        </div>
    );
}
