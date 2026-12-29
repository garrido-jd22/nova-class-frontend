"use client";

import { use } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import Alert from "@/components/ui/alert";
import { LESSON_PARAM, ROUTES } from "@/config/routes";
import { useAsyncResource } from "@/hooks/use-async-resource";
import { getCourse } from "@/lib/services/courses.service";
import LessonDiscussion from "@/features/community/components/lesson-discussion";
import CoursePlayer from "./course-player";

/** Así verá el estudiante el curso, aunque todavía sea borrador. */
export default function CoursePreview({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    // Desde "Preguntas sin responder" se llega directo a la lección.
    const lessonId = useSearchParams().get(LESSON_PARAM);
    const { data: course, error, loading } = useAsyncResource(id, () => getCourse(id), "No fue posible cargar el curso.");

    if (loading) return <div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />;
    if (error || !course) return <Alert message={error?.message ?? "No fue posible cargar el curso."} />;

    return (
        <div className="space-y-6">
            <Link
                href={ROUTES.teacherCourse(course.id)}
                className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary"
            >
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Volver al editor
            </Link>
            <div>
                <Alert tone="info" message="Vista previa: así verán el curso tus estudiantes. Aquí también respondes sus preguntas." />
                <h1 className="mt-4 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">
                    {course.titulo}
                </h1>
            </div>
            <CoursePlayer
                key={lessonId ?? "inicio"}
                modules={course.modulos}
                initialLessonId={lessonId}
                renderDiscussion={(lesson) => <LessonDiscussion key={lesson.id} courseId={course.id} lessonId={lesson.id} />}
            />
        </div>
    );
}
