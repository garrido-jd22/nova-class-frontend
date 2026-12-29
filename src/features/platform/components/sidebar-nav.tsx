"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Avatar from "@/components/ui/avatar";
import ThemeToggle from "@/components/ui/theme-toggle";
import { PLATFORM_NAV_ITEMS } from "@/config/navigation";
import { ROLE_LABELS } from "@/config/roles";
import { ROUTES } from "@/config/routes";
import type { UserRole } from "@/types/user.types";

interface SidebarNavProps {
    role: UserRole;
    name: string;
    photoUrl: string | null;
    /** Se llama al elegir un enlace (el menú móvil lo usa para cerrarse). */
    onNavigate?: () => void;
}

const isActive = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);

/** Menú lateral de la plataforma: secciones según el rol y, abajo, la tarjeta del usuario. */
export default function SidebarNav({ role, name, photoUrl, onNavigate }: SidebarNavProps) {
    const pathname = usePathname();
    const items = PLATFORM_NAV_ITEMS.filter((item) => item.roles.includes(role));

    return (
        <div className="flex-1 min-h-0 flex flex-col">
            <nav aria-label="Navegación de la plataforma" className="flex-1 overflow-y-auto">
                <p className="px-3 pb-2 text-[12px] font-semibold uppercase tracking-wider text-muted">Menú</p>
                <ul className="flex flex-col gap-1">
                    {items.map(({ href, label, icon: Icon }) => {
                        const active = isActive(pathname, href);
                        return (
                            <li key={label}>
                                <Link
                                    href={href}
                                    onClick={onNavigate}
                                    aria-current={active ? "page" : undefined}
                                    className={`flex items-center gap-3 h-11 px-3 rounded-2xl text-[15px] transition-colors ${
                                        active
                                            ? "bg-primary text-primary-foreground font-semibold shadow-[0_6px_16px_-6px_var(--primary)]"
                                            : "text-muted font-medium hover:text-foreground hover:bg-surface"
                                    }`}
                                >
                                    {/* El fondo lo lleva el botón; el ícono va sin recuadro. */}
                                    <Icon aria-hidden="true" className="w-5 h-5 shrink-0" strokeWidth={1.9} />
                                    {label}
                                </Link>
                            </li>
                        );
                    })}
                </ul>
            </nav>

            <div className="pt-4 mt-4 border-t border-border space-y-3">
                <Link
                    href={ROUTES.profile}
                    onClick={onNavigate}
                    aria-current={isActive(pathname, ROUTES.profile) ? "page" : undefined}
                    className="flex items-center gap-3 p-2.5 rounded-2xl bg-surface shadow-card border border-border hover:border-primary transition-colors"
                >
                    <Avatar name={name} src={photoUrl} />
                    <span className="min-w-0">
                        <span className="block text-[14px] font-semibold text-foreground truncate">{name}</span>
                        <span className="block text-[12.5px] text-muted">{ROLE_LABELS[role]} · Mi perfil</span>
                    </span>
                </Link>
                <div className="flex items-center justify-between px-2">
                    <span className="text-[13px] text-muted">Tema</span>
                    <ThemeToggle />
                </div>
            </div>
        </div>
    );
}
