import { requireUser } from "@/lib/server/session";
import SidebarNav from "./sidebar-nav";

/** Menú lateral de escritorio. Lee la sesión: va dentro de <Suspense>. */
export default async function PlatformSidebar() {
    const user = await requireUser();
    return <SidebarNav role={user.rol} name={user.nombre_completo} photoUrl={user.foto_url} />;
}
