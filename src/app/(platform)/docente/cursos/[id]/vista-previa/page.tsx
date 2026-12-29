import type { Metadata } from "next";
import { Suspense } from "react";
import CoursePreview from "@/features/courses/components/course-preview";

export const metadata: Metadata = { title: "Vista previa" };

export default function CoursePreviewPage({ params }: PageProps<"/docente/cursos/[id]/vista-previa">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <CoursePreview params={params} />
        </Suspense>
    );
}
