"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, GraduationCap, Pencil } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import ButtonLink from "@/components/ui/button-link";
import { ROUTES } from "@/config/routes";
import type { CatalogCourseDetail } from "@/interfaces/course.interface";
import { ApiError } from "@/lib/services/api.service";
import { enroll } from "@/lib/services/learning.service";

/** Botón principal del detalle del curso: inscribirse, continuar o editar. */
export default function EnrollAction({ course }: { course: CatalogCourseDetail }) {
    const router = useRouter();
    const [submitting, setSubmitting] = useState(false);
    const [error, setError] = useState<string | null>(null);

    if (course.es_docente_del_curso) {
        return (
            <div className="flex flex-col sm:flex-row sm:items-center gap-3">
                <ButtonLink href={ROUTES.teacherCourse(course.id)} variant="secondary" className="w-full sm:w-auto">
                    <Pencil aria-hidden="true" className="w-4 h-4" /> Editar curso
                </ButtonLink>
                <p className="text-[14px] text-muted">Eres docente de este curso.</p>
            </div>
        );
    }

    if (course.inscrito) {
        return (
            <ButtonLink href={ROUTES.classroom(course.id)} className="w-full sm:w-auto">
                Ir al curso <ArrowRight aria-hidden="true" className="w-4 h-4" />
            </ButtonLink>
        );
    }

    const handleEnroll = async () => {
        setSubmitting(true);
        setError(null);
        try {
            await enroll(course.id);
            router.push(ROUTES.classroom(course.id));
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "No fue posible inscribirte.");
            setSubmitting(false);
        }
    };

    return (
        <div className="space-y-3">
            <Button onClick={handleEnroll} loading={submitting} className="w-full sm:w-auto">
                <GraduationCap aria-hidden="true" className="w-4 h-4" /> Inscribirme gratis
            </Button>
            {error && <Alert message={error} />}
        </div>
    );
}
