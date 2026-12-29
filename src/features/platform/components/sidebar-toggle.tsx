"use client";

import { useSyncExternalStore } from "react";
import { PanelLeftClose, PanelLeftOpen } from "lucide-react";
import { isSidebarCollapsed, setSidebarCollapsed, subscribeToSidebar } from "@/lib/services/sidebar.service";

const getServerSnapshot = () => false;

/** Botón de escritorio para mostrar u ocultar el menú lateral. */
export default function SidebarToggle() {
    const collapsed = useSyncExternalStore(subscribeToSidebar, isSidebarCollapsed, getServerSnapshot);
    const label = collapsed ? "Mostrar menú lateral" : "Ocultar menú lateral";
    const Icon = collapsed ? PanelLeftOpen : PanelLeftClose;

    return (
        <button
            type="button"
            onClick={() => setSidebarCollapsed(!collapsed)}
            aria-label={label}
            aria-expanded={!collapsed}
            aria-controls="menu-lateral"
            title={label}
            className="hidden lg:inline-flex w-10 h-10 rounded-full items-center justify-center bg-surface border border-border text-foreground hover:border-primary hover:text-primary transition-colors cursor-pointer"
        >
            <Icon aria-hidden="true" className="w-5 h-5" strokeWidth={1.8} />
        </button>
    );
}
