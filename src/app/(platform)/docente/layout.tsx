import { Suspense } from "react";
import TeacherGuard from "@/features/courses/components/teacher-guard";

/** Área del docente: valida el rol antes de mostrar cualquier página. */
export default function TeacherLayout({ children }: LayoutProps<"/docente">) {
    return (
        <Suspense fallback={<div className="h-80 rounded-3xl bg-surface-muted animate-pulse" />}>
            <TeacherGuard>{children}</TeacherGuard>
        </Suspense>
    );
}
