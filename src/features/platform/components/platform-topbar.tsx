import Logo from "@/components/ui/logo";
import NotificationsMenu from "@/features/notifications/components/notifications-menu";
import { requireUser } from "@/lib/server/session";
import MobileSidebar from "./mobile-sidebar";
import SidebarToggle from "./sidebar-toggle";
import UserMenu from "./user-menu";

/** Barra superior: en móvil, el botón del menú y el logo; a la derecha, notificaciones y perfil. */
export default async function PlatformTopbar() {
    const user = await requireUser();

    return (
        <>
            <div className="flex items-center gap-3">
                <MobileSidebar role={user.rol} name={user.nombre_completo} photoUrl={user.foto_url} />
                <SidebarToggle />
                {/* En escritorio el logo solo aparece aquí cuando el menú lateral está oculto. */}
                <div className="topbar-logo lg:hidden">
                    <Logo />
                </div>
            </div>
            <div className="ml-auto flex items-center gap-2 sm:gap-3">
                <NotificationsMenu />
                <UserMenu
                    id={user.id}
                    name={user.nombre_completo}
                    email={user.correo}
                    role={user.rol}
                    photoUrl={user.foto_url}
                />
            </div>
        </>
    );
}
