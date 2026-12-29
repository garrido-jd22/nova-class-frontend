import type { ReactNode } from "react";
import { requireUser } from "@/lib/server/session";

/** Solo docentes y administradores entran al constructor de cursos. */
export default async function TeacherGuard({ children }: { children: ReactNode }) {
    await requireUser(["docente", "administrador"]);
    return <>{children}</>;
}
