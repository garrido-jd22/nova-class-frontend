import Link from "next/link";
import { BookPlus, Layers, PlayCircle } from "lucide-react";
import Alert from "@/components/ui/alert";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import { AUDIENCE_LABELS, COURSE_ROLE_LABELS } from "@/config/courses";
import { ROUTES } from "@/config/routes";
import type { CourseSummary } from "@/interfaces/course.interface";
import { formatDate, plural } from "@/lib/format";
import { serverGet } from "@/lib/server/api";
import CourseCover from "./course-cover";
import CourseStatusBadge from "./course-status-badge";

/** Cursos que el docente puede editar (propios y como co-docente). Se arma en el servidor (va dentro de <Suspense>). */
export default async function MyCoursesList() {
    const { data: courses, error } = await serverGet<CourseSummary[]>("/cursos", "No fue posible cargar tus cursos.");

    if (error) return <Alert message={error.message} />;
    if (!courses?.length) {
        return (
            <EmptyState
                icon={BookPlus}
                title="Aún no tienes cursos"
                description="Crea tu primer curso y organízalo en módulos y lecciones, con videos de YouTube y materiales."
                action={<ButtonLink href={ROUTES.newCourse}>Crear curso</ButtonLink>}
            />
        );
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {courses.map((course) => (
                <Link
                    key={course.id}
                    href={ROUTES.teacherCourse(course.id)}
                    className="group flex flex-col rounded-2xl bg-surface shadow-card border border-border overflow-hidden hover:border-primary transition-colors"
                >
                    <CourseCover title={course.titulo} imageUrl={course.portada_url} className="h-28" />
                    <div className="flex-1 flex flex-col p-5">
                        <div className="flex flex-wrap items-center gap-2">
                            <CourseStatusBadge status={course.estado} />
                            {course.mi_rol !== "propietario" && (
                                <span className="px-2.5 py-0.5 rounded-full bg-primary-soft text-primary-soft-foreground text-[12.5px] font-semibold">
                                    {COURSE_ROLE_LABELS[course.mi_rol]}
                                </span>
                            )}
                        </div>
                        <h3 className="mt-2.5 text-[17px] font-semibold leading-snug text-foreground group-hover:text-primary break-words">
                            {course.titulo}
                        </h3>
                        <p className="mt-1 text-[13.5px] text-muted">{AUDIENCE_LABELS[course.audiencia]}</p>
                        <div className="mt-auto pt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
                            <span className="inline-flex items-center gap-1.5">
                                <Layers aria-hidden="true" className="w-3.5 h-3.5" />
                                {plural(course.total_modulos, "módulo", "módulos")}
                            </span>
                            <span className="inline-flex items-center gap-1.5">
                                <PlayCircle aria-hidden="true" className="w-3.5 h-3.5" />
                                {plural(course.total_lecciones, "lección", "lecciones")}
                            </span>
                        </div>
                        <p className="mt-2 text-[12.5px] text-muted">
                            Actualizado el {formatDate(course.fecha_actualizacion)}
                            {course.mi_rol === "administrador" && ` · ${course.propietario.nombre_completo}`}
                        </p>
                    </div>
                </Link>
            ))}
        </div>
    );
}
