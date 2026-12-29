import type { Metadata } from "next";
import { Suspense } from "react";
import CatalogCourseDetail from "@/features/catalog/components/catalog-course-detail";
import type { CatalogCourseDetail as CatalogCourseData } from "@/interfaces/course.interface";
import { serverGet } from "@/lib/server/api";

export const metadata: Metadata = { title: "Curso" };

async function CatalogCourse({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const result = await serverGet<CatalogCourseData>(`/catalogo/${encodeURIComponent(id)}`, "No fue posible cargar el curso.");
    return <CatalogCourseDetail result={result} />;
}

export default function CatalogCoursePage({ params }: PageProps<"/cursos/[id]">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <CatalogCourse params={params} />
        </Suspense>
    );
}
