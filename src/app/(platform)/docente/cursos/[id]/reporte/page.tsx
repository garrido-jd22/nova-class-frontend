import type { Metadata } from "next";
import { Suspense } from "react";
import CourseReportView from "@/features/reports/components/course-report";
import type { CourseReport } from "@/interfaces/report.interface";
import { serverGet } from "@/lib/server/api";

export const metadata: Metadata = { title: "Reporte del curso" };

async function Report({ params }: { params: Promise<{ id: string }> }) {
    const { id } = await params;
    const result = await serverGet<CourseReport>(`/cursos/${encodeURIComponent(id)}/reporte`, "No fue posible cargar el reporte.");
    return <CourseReportView id={id} result={result} />;
}

export default function CourseReportPage({ params }: PageProps<"/docente/cursos/[id]/reporte">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <Report params={params} />
        </Suspense>
    );
}
