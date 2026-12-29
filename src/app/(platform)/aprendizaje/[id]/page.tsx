import type { Metadata } from "next";
import { Suspense } from "react";
import ClassroomView from "@/features/learning/components/classroom-view";

export const metadata: Metadata = { title: "Aula" };

export default function ClassroomPage({ params }: PageProps<"/aprendizaje/[id]">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <ClassroomView params={params} />
        </Suspense>
    );
}
