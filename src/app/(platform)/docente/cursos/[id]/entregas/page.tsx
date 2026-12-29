import type { Metadata } from "next";
import { Suspense } from "react";
import SubmissionsReview from "@/features/submissions/components/submissions-review";

export const metadata: Metadata = { title: "Entregas de exámenes" };

export default function CourseSubmissionsPage({ params }: PageProps<"/docente/cursos/[id]/entregas">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <SubmissionsReview params={params} />
        </Suspense>
    );
}
