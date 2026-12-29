import { requireUser } from "@/lib/server/session";
import UsersManager from "./users-manager";

/** Verifica el rol de administrador antes de mostrar el listado. */
export default async function UsersAdminSection() {
    const admin = await requireUser(["administrador"]);
    return <UsersManager currentUserId={admin.id} />;
}
