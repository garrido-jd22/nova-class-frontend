import { requireUser } from "@/lib/server/session";
import TeacherRequestsManager from "./teacher-requests-manager";

/** Verifica el rol de administrador antes de mostrar la bandeja. */
export default async function TeacherRequestsSection() {
    await requireUser(["administrador"]);
    return <TeacherRequestsManager />;
}
