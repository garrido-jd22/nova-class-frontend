"use client";

import { use, useCallback, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, BarChart3, Eye, FilePenLine, SearchX, Trash2 } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import ButtonLink from "@/components/ui/button-link";
import ConfirmButton from "@/components/ui/confirm-button";
import EmptyState from "@/components/ui/empty-state";
import { AUDIENCE_LABELS, COURSE_ROLE_LABELS } from "@/config/courses";
import { ROUTES } from "@/config/routes";
import { useCourseEditor } from "@/hooks/use-course-editor";
import type { CoursePayload } from "@/interfaces/course.interface";
import { ApiError } from "@/lib/services/api.service";
import { deleteCourse, setCoursePublished, updateCourse } from "@/lib/services/courses.service";
import CourseCoTeachers from "./course-co-teachers";
import CourseContentEditor from "./course-content-editor";
import CourseCoverEditor from "./course-cover-editor";
import CourseInfoForm from "./course-info-form";
import CourseStatusBadge from "./course-status-badge";

const TABS = [
    { id: "contenido", label: "Contenido" },
    { id: "informacion", label: "Información" },
    { id: "co-docentes", label: "Co-docentes" },
] as const;
type TabId = (typeof TABS)[number]["id"];

/** Editor de un curso: contenido, datos generales, co-docentes y publicación. */
export default function CourseEditor({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { course, loading, loadError, actionError, busy, run, clearMessages, replaceCourse } = useCourseEditor(id);
    const [tab, setTab] = useState<TabId>("contenido");
    const [deleteError, setDeleteError] = useState<string | null>(null);

    // Los errores de este formulario se muestran dentro del propio formulario.
    const saveInfo = useCallback(
        async (payload: CoursePayload) => replaceCourse(await updateCourse(id, payload)),
        [id, replaceCourse]
    );

    const removeCourse = useCallback(async () => {
        try {
            await deleteCourse(id);
            router.replace(ROUTES.teacherCourses);
        } catch (err) {
            setDeleteError(err instanceof ApiError ? err.message : "No fue posible eliminar el curso.");
        }
    }, [id, router]);

    if (loading) return <div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />;
    if (loadError || !course) {
        const notFound = loadError?.status === 404 || loadError?.status === 403;
        return notFound ? (
            <EmptyState
                icon={SearchX}
                title="No encontramos este curso"
                description="Puede que lo hayan eliminado o que no tengas permiso para editarlo."
                action={<ButtonLink href={ROUTES.teacherCourses}>Volver a mis cursos</ButtonLink>}
            />
        ) : (
            <Alert message={loadError?.message ?? "No fue posible cargar el curso."} />
        );
    }

    const published = course.estado === "publicado";
    const lessonCount = course.modulos.reduce((total, module) => total + module.lecciones.length, 0);
    const hasExams = course.modulos.some((module) => module.lecciones.some((lesson) => lesson.tipo === "examen_escrito"));

    return (
        <div className="space-y-6">
            <Link href={ROUTES.teacherCourses} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Mis cursos
            </Link>

            <header className="flex flex-col lg:flex-row lg:items-start lg:justify-between gap-4">
                <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                        <CourseStatusBadge status={course.estado} />
                        <span className="text-[13px] text-muted">{AUDIENCE_LABELS[course.audiencia]}</span>
                        {course.mi_rol && course.mi_rol !== "propietario" && (
                            <span className="text-[13px] text-muted">· {COURSE_ROLE_LABELS[course.mi_rol]}</span>
                        )}
                    </div>
                    <h1 className="mt-2 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">
                        {course.titulo}
                    </h1>
                </div>
                <div className="flex flex-col sm:flex-row gap-3 shrink-0">
                    {hasExams && (
                        <ButtonLink href={ROUTES.teacherCourseSubmissions(course.id)} variant="secondary">
                            <FilePenLine aria-hidden="true" className="w-4 h-4" /> Entregas
                        </ButtonLink>
                    )}
                    {published && (
                        <ButtonLink href={ROUTES.teacherCourseReport(course.id)} variant="secondary">
                            <BarChart3 aria-hidden="true" className="w-4 h-4" /> Reporte
                        </ButtonLink>
                    )}
                    <ButtonLink href={ROUTES.teacherCoursePreview(course.id)} variant="secondary">
                        <Eye aria-hidden="true" className="w-4 h-4" /> Vista previa
                    </ButtonLink>
                    <Button
                        variant={published ? "secondary" : "primary"}
                        disabled={busy}
                        onClick={() =>
                            run(
                                () => setCoursePublished(course.id, !published),
                                published ? "El curso volvió a borrador." : "¡Curso publicado! Ya aparece en el catálogo."
                            )
                        }
                    >
                        {published ? "Volver a borrador" : "Publicar curso"}
                    </Button>
                </div>
            </header>

            {!published && lessonCount === 0 && (
                <Alert tone="info" message="Para publicar, agrega al menos un módulo con contenido." />
            )}
            {actionError && <Alert message={actionError} />}

            <div role="tablist" aria-label="Secciones del curso" className="flex gap-1 border-b border-border overflow-x-auto">
                {TABS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        id={`tab-${item.id}`}
                        aria-selected={tab === item.id}
                        aria-controls={`panel-${item.id}`}
                        onClick={() => {
                            setTab(item.id);
                            clearMessages();
                        }}
                        className={`shrink-0 px-4 h-11 -mb-px border-b-2 text-[15px] font-medium transition-colors cursor-pointer ${
                            tab === item.id
                                ? "border-primary text-primary"
                                : "border-transparent text-muted hover:text-foreground"
                        }`}
                    >
                        {item.label}
                    </button>
                ))}
            </div>

            <div role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`}>
                {tab === "contenido" && (
                    <CourseContentEditor course={course} busy={busy} actionError={actionError} run={run} />
                )}

                {tab === "informacion" && (
                    <div className="space-y-6">
                        <CourseCoverEditor course={course} busy={busy} run={run} />
                        <div className="p-5 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
                            <CourseInfoForm
                                initial={{
                                    titulo: course.titulo,
                                    resumen: course.resumen,
                                    descripcion: course.descripcion,
                                    audiencia: course.audiencia,
                                    modo_ruta: course.modo_ruta,
                                }}
                                submitLabel="Guardar cambios"
                                successMessage="Cambios guardados."
                                onSubmit={saveInfo}
                            />
                        </div>
                        {course.mi_rol !== "co_docente" && (
                            <div className="p-5 sm:p-6 rounded-3xl border border-red-200 dark:border-red-900/60 space-y-3">
                                <h2 className="text-[16px] font-semibold text-foreground">Eliminar curso</h2>
                                <p className="text-[14px] text-muted">
                                    Se borran sus módulos, lecciones y materiales. No se puede deshacer.
                                </p>
                                {deleteError && <Alert message={deleteError} />}
                                <ConfirmButton
                                    size="md"
                                    label={
                                        <>
                                            <Trash2 aria-hidden="true" className="w-4 h-4" /> Eliminar curso
                                        </>
                                    }
                                    question="¿Eliminar definitivamente?"
                                    onConfirm={removeCourse}
                                />
                            </div>
                        )}
                    </div>
                )}

                {tab === "co-docentes" && <CourseCoTeachers course={course} busy={busy} run={run} />}
            </div>
        </div>
    );
}
