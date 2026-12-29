"use client";

import { useCallback } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import { EMPTY_COURSE } from "@/hooks/use-course-info-form";
import type { CoursePayload } from "@/interfaces/course.interface";
import { createCourse } from "@/lib/services/courses.service";
import CourseInfoForm from "./course-info-form";

/** Crea el curso como borrador y abre el editor. */
export default function NewCourseForm() {
    const router = useRouter();
    const handleCreate = useCallback(
        async (payload: CoursePayload) => {
            const course = await createCourse(payload);
            router.push(ROUTES.teacherCourse(course.id));
        },
        [router]
    );

    return (
        <div className="max-w-3xl p-6 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
            <CourseInfoForm
                initial={EMPTY_COURSE}
                submitLabel="Crear y empezar a construir"
                successMessage="Curso creado como borrador."
                onSubmit={handleCreate}
            />
        </div>
    );
}
