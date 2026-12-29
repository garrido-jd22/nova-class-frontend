import type { Metadata } from "next";
import { Suspense } from "react";
import { Plus } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import CardGridSkeleton from "@/components/ui/card-grid-skeleton";
import PageHeader from "@/components/ui/page-header";
import { ROUTES } from "@/config/routes";
import PendingQuestions from "@/features/community/components/pending-questions";
import MyCoursesList from "@/features/courses/components/my-courses-list";

export const metadata: Metadata = { title: "Mis cursos" };

export default function TeacherCoursesPage() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Mis cursos"
                description="Tú decides cómo se presenta cada curso: módulos, lecciones, videos y materiales."
                actions={
                    <ButtonLink href={ROUTES.newCourse}>
                        <Plus aria-hidden="true" className="w-4 h-4" /> Nuevo curso
                    </ButtonLink>
                }
            />
            {/* Las preguntas y los cursos se piden a la vez, cada uno en su propio streaming. */}
            <Suspense fallback={null}>
                <PendingQuestions />
            </Suspense>
            <Suspense fallback={<CardGridSkeleton />}>
                <MyCoursesList />
            </Suspense>
        </div>
    );
}
