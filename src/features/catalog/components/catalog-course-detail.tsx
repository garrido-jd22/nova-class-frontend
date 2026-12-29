import Link from "next/link";
import { ArrowLeft, ClipboardCheck, Clock, PlayCircle, Route, SearchX } from "lucide-react";
import Alert from "@/components/ui/alert";
import Avatar from "@/components/ui/avatar";
import EmptyState from "@/components/ui/empty-state";
import { AUDIENCE_LABELS, ROUTE_MODE_LABELS } from "@/config/courses";
import { ROUTES } from "@/config/routes";
import CourseCover from "@/features/courses/components/course-cover";
import type { CatalogCourseDetail as CatalogCourseData } from "@/interfaces/course.interface";
import { plural } from "@/lib/format";
import type { ServerResult } from "@/lib/server/api";
import EnrollAction from "./enroll-action";

/** Presentación y temario de un curso publicado. Se arma en el servidor; solo el botón de inscripción es interactivo. */
export default function CatalogCourseDetail({ result }: { result: ServerResult<CatalogCourseData> }) {
    const { data: course, error } = result;

    if (error?.status === 404) {
        return (
            <EmptyState
                icon={SearchX}
                title="Este curso no está disponible"
                description="Puede que lo hayan despublicado o que no sea para tu perfil."
                action={<Link href={ROUTES.catalog} className="font-semibold text-primary hover:underline">Volver al catálogo</Link>}
            />
        );
    }
    if (error || !course) return <Alert message={error?.message ?? "No fue posible cargar el curso."} />;

    return (
        <div className="space-y-6">
            <Link href={ROUTES.catalog} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Catálogo
            </Link>

            <section className="rounded-3xl bg-surface shadow-card border border-border overflow-hidden">
                <CourseCover title={course.titulo} imageUrl={course.portada_url} className="h-36 sm:h-48" sizes="(min-width: 1024px) 1100px, 100vw" priority />
                <div className="p-6 sm:p-8">
                    <span className="text-[13px] font-semibold text-primary">{AUDIENCE_LABELS[course.audiencia]}</span>
                    <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">
                        {course.titulo}
                    </h1>
                    {course.resumen && <p className="mt-2 text-[16px] text-muted">{course.resumen}</p>}
                    <div className="mt-4 flex flex-wrap gap-x-5 gap-y-2 text-[14px] text-muted">
                        <span className="inline-flex flex-wrap items-center gap-1.5">
                            <Link
                                href={ROUTES.publicProfile(course.docente_id)}
                                className="inline-flex items-center gap-2 font-medium text-foreground hover:text-primary"
                            >
                                <Avatar name={course.docente} src={course.docente_foto_url} className="!w-7 !h-7 !text-[11px]" />
                                {course.docente}
                            </Link>
                            {course.co_docentes.length > 0 && <span>con {course.co_docentes.join(", ")}</span>}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <PlayCircle aria-hidden="true" className="w-4 h-4" />
                            {plural(course.total_lecciones, "lección", "lecciones")} en{" "}
                            {plural(course.total_modulos, "módulo", "módulos")}
                        </span>
                        <span className="inline-flex items-center gap-1.5">
                            <Route aria-hidden="true" className="w-4 h-4" /> {ROUTE_MODE_LABELS[course.modo_ruta]}
                        </span>
                    </div>
                    <div className="mt-6">
                        <EnrollAction course={course} />
                    </div>
                </div>
            </section>

            {course.descripcion && (
                <section className="p-6 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
                    <h2 className="text-xl font-semibold text-foreground">Sobre el curso</h2>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-foreground whitespace-pre-line">{course.descripcion}</p>
                </section>
            )}

            <section className="p-6 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
                <h2 className="text-xl font-semibold text-foreground">Temario</h2>
                <ol className="mt-4 space-y-4">
                    {course.modulos.map((module, index) => (
                        <li key={module.id} className="rounded-2xl border border-border">
                            <div className="px-4 sm:px-5 py-3.5 border-b border-border">
                                <p className="text-[12.5px] font-semibold text-muted">Módulo {index + 1}</p>
                                <h3 className="text-[16px] font-semibold text-foreground break-words">{module.titulo}</h3>
                            </div>
                            <ul className="divide-y divide-border">
                                {module.lecciones.map((lesson) => (
                                    <li key={lesson.id} className="px-4 sm:px-5 py-3 flex items-center gap-3 text-[14.5px]">
                                        <PlayCircle
                                            aria-hidden="true"
                                            className={`w-4 h-4 shrink-0 ${lesson.tiene_video ? "text-primary" : "text-muted/50"}`}
                                        />
                                        <span className="flex-1 min-w-0 text-foreground break-words">{lesson.titulo}</span>
                                        {lesson.tiene_cuestionario && (
                                            <span className="inline-flex items-center gap-1 text-[13px] text-muted shrink-0">
                                                <ClipboardCheck aria-hidden="true" className="w-3.5 h-3.5" /> Cuestionario
                                            </span>
                                        )}
                                        {lesson.duracion_minutos ? (
                                            <span className="inline-flex items-center gap-1 text-[13px] text-muted shrink-0">
                                                <Clock aria-hidden="true" className="w-3.5 h-3.5" /> {lesson.duracion_minutos} min
                                            </span>
                                        ) : null}
                                    </li>
                                ))}
                            </ul>
                        </li>
                    ))}
                </ol>
            </section>
        </div>
    );
}
