import type { Metadata } from "next";
import { Suspense } from "react";
import CardGridSkeleton from "@/components/ui/card-grid-skeleton";
import PageHeader from "@/components/ui/page-header";
import MyLearningList from "@/features/learning/components/my-learning-list";

export const metadata: Metadata = { title: "Mi aprendizaje" };

export default function MyLearningPage() {
    return (
        <div className="space-y-6">
            <PageHeader title="Mi aprendizaje" description="Los cursos en los que estás inscrito y tu avance en cada uno." />
            <Suspense fallback={<CardGridSkeleton />}>
                <MyLearningList />
            </Suspense>
        </div>
    );
}
