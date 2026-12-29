import type { Metadata } from "next";
import { Suspense } from "react";
import CourseEditor from "@/features/courses/components/course-editor";

export const metadata: Metadata = { title: "Editar curso" };

export default function CourseEditorPage({ params }: PageProps<"/docente/cursos/[id]">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <CourseEditor params={params} />
        </Suspense>
    );
}
