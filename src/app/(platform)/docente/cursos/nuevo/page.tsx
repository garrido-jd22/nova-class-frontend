import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import PageHeader from "@/components/ui/page-header";
import { ROUTES } from "@/config/routes";
import NewCourseForm from "@/features/courses/components/new-course-form";

export const metadata: Metadata = { title: "Nuevo curso" };

export default function NewCoursePage() {
    return (
        <div className="space-y-6">
            <Link href={ROUTES.teacherCourses} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Mis cursos
            </Link>
            <PageHeader
                title="Nuevo curso"
                description="Empieza con los datos generales. Después agregas módulos y lecciones."
            />
            <NewCourseForm />
        </div>
    );
}
