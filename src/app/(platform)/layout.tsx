import { Suspense } from "react";
import Logo from "@/components/ui/logo";
import PlatformSidebar from "@/features/platform/components/platform-sidebar";
import PlatformTopbar from "@/features/platform/components/platform-topbar";

/**
 * Área con sesión: menú lateral a la izquierda (escritorio, se puede ocultar) y barra superior con
 * notificaciones y perfil. Lo que depende del usuario llega en streaming.
 */
export default function PlatformLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="platform-shell min-h-screen">
            {/* Se oculta y se muestra con el botón de la barra superior (ver .platform-shell en globals.css). */}
            <aside id="menu-lateral" className="platform-aside hidden lg:block sticky top-0 h-screen border-r border-border bg-background">
                <div className="platform-aside-inner w-[17rem] h-full flex flex-col px-4 py-5">
                    <div className="px-2 pb-7">
                        <Logo />
                    </div>
                    <Suspense fallback={<div className="flex-1 rounded-3xl bg-surface-muted animate-pulse" />}>
                        <PlatformSidebar />
                    </Suspense>
                </div>
            </aside>
            <div className="min-w-0 flex flex-col min-h-screen">
                <header className="sticky top-0 z-40 bg-background/85 backdrop-blur-md border-b border-border lg:border-transparent">
                    <div className="relative h-16 px-4 sm:px-6 lg:px-8 flex items-center gap-3">
                        <Suspense fallback={<div className="ml-auto h-10 w-40 rounded-full bg-surface-muted animate-pulse" />}>
                            <PlatformTopbar />
                        </Suspense>
                    </div>
                </header>
                <main className="flex-1 w-full max-w-[1220px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">{children}</main>
            </div>
        </div>
    );
}
