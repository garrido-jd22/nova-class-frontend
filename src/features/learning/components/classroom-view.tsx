"use client";

import { use, useEffect, useMemo, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeft, SearchX, UserRound } from "lucide-react";
import Alert from "@/components/ui/alert";
import ButtonLink from "@/components/ui/button-link";
import ConfirmButton from "@/components/ui/confirm-button";
import EmptyState from "@/components/ui/empty-state";
import ProgressBar from "@/components/ui/progress-bar";
import { ROUTE_MODE_LABELS } from "@/config/courses";
import { ROUTES } from "@/config/routes";
import CoursePlayer from "@/features/courses/components/course-player";
import { useClassroom } from "@/hooks/use-classroom";
import { ApiError } from "@/lib/services/api.service";
import { unenroll } from "@/lib/services/learning.service";
import { plural } from "@/lib/format";
import LessonDiscussion from "@/features/community/components/lesson-discussion";
import type { StudentSubmission } from "@/interfaces/learning.interface";
import CourseCompletedBanner from "./course-completed-banner";

// Cuestionarios y exámenes solo existen en algunos cursos: su código se carga aparte.
const loadLessonQuiz = () => import("./lesson-quiz");
const loadWrittenExam = () => import("./written-exam");
const ItemSkeleton = () => <div className="h-56 rounded-2xl bg-surface-muted animate-pulse" />;
const LessonQuiz = dynamic(loadLessonQuiz, { loading: ItemSkeleton });
const WrittenExam = dynamic(loadWrittenExam, { loading: ItemSkeleton });

/** Aula: el curso como lo armó el docente, con el avance del estudiante. */
export default function ClassroomView({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const router = useRouter();
    const { classroom, error, loading, togglingLessonId, toggleLesson, refresh, replace } = useClassroom(id);
    const [leaveError, setLeaveError] = useState<string | null>(null);

    // Entrega de cada examen por id: una sola pasada en vez de buscar en todo el curso en cada render.
    const submissions = useMemo(() => {
        const map = new Map<string, StudentSubmission | null>();
        for (const item of classroom?.modulos ?? []) {
            for (const lesson of item.lecciones) map.set(lesson.id, lesson.entrega ?? null);
        }
        return map;
    }, [classroom]);

    // Si el curso tiene cuestionarios o exámenes, su código se descarga mientras se lee el resto.
    const types = useMemo(
        () => new Set(classroom?.modulos.flatMap((module) => module.lecciones.map((lesson) => lesson.tipo)) ?? []),
        [classroom]
    );
    const hasQuiz = types.has("cuestionario");
    const hasExam = types.has("examen_escrito");
    useEffect(() => {
        if (hasQuiz) void loadLessonQuiz();
        if (hasExam) void loadWrittenExam();
    }, [hasQuiz, hasExam]);

    if (loading) return <div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />;
    if (error?.codigo === "NO_INSCRITO") {
        return (
            <EmptyState
                icon={SearchX}
                title="Aún no estás inscrito"
                description="Inscríbete desde el catálogo para ver las lecciones y guardar tu avance."
                action={<ButtonLink href={ROUTES.catalogCourse(id)}>Ver el curso</ButtonLink>}
            />
        );
    }
    if (error?.status === 404) {
        return (
            <EmptyState
                icon={SearchX}
                title="Este curso no está disponible"
                description="Puede que el docente lo haya despublicado por un tiempo."
                action={<Link href={ROUTES.learning} className="font-semibold text-primary hover:underline">Volver a mi aprendizaje</Link>}
            />
        );
    }
    if (error || !classroom) return <Alert message={error?.message ?? "No fue posible cargar el curso."} />;

    const { progreso } = classroom;

    const leave = async () => {
        setLeaveError(null);
        try {
            await unenroll(classroom.id);
            router.push(ROUTES.learning);
        } catch (err) {
            setLeaveError(err instanceof ApiError ? err.message : "No fue posible cancelar la inscripción.");
        }
    };

    return (
        <div className="space-y-5">
            <Link href={ROUTES.learning} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Mi aprendizaje
            </Link>

            {/* Encabezado compacto: el espacio es para el contenido del curso. */}
            <section className="px-4 py-3 sm:px-5 rounded-2xl bg-surface shadow-card border border-border flex flex-col md:flex-row md:items-center gap-3 md:gap-6">
                <div className="min-w-0 flex-1">
                    <h1 className="text-[17px] sm:text-lg font-semibold leading-snug tracking-tight text-foreground break-words">
                        {classroom.titulo}
                    </h1>
                    <p className="mt-0.5 flex flex-wrap items-center gap-x-1.5 text-[13px] text-muted">
                        <span className="font-medium text-primary">{ROUTE_MODE_LABELS[classroom.modo_ruta]}</span>
                        <span aria-hidden="true">·</span>
                        <UserRound aria-hidden="true" className="w-3.5 h-3.5 shrink-0" />
                        <Link href={ROUTES.publicProfile(classroom.docente_id)} className="font-medium text-foreground hover:text-primary">
                            {classroom.docente}
                        </Link>
                        {classroom.co_docentes.length > 0 ? <span>con {classroom.co_docentes.join(", ")}</span> : null}
                    </p>
                </div>
                <div className="md:w-64 shrink-0">
                    <div className="flex items-baseline justify-between gap-3 text-[13px]">
                        <span className="text-muted">
                            {progreso.lecciones_completadas} de {plural(progreso.total_lecciones, "lección", "lecciones")}
                        </span>
                        <span className="font-semibold text-foreground">{progreso.porcentaje}%</span>
                    </div>
                    <ProgressBar value={progreso.porcentaje} label="Avance del curso" className="mt-1.5" />
                </div>
            </section>

            {(progreso.completado || classroom.certificado_codigo) && (
                <CourseCompletedBanner courseId={classroom.id} certificateCode={classroom.certificado_codigo} />
            )}

            <CoursePlayer
                modules={classroom.modulos}
                initialLessonId={classroom.siguiente_leccion_id}
                onToggleComplete={toggleLesson}
                togglingLessonId={togglingLessonId}
                renderQuiz={(lesson) => (
                    <LessonQuiz key={lesson.id} courseId={classroom.id} lessonId={lesson.id} onLessonCompleted={refresh} />
                )}
                renderExam={(lesson) => {
                    const submission = submissions.get(lesson.id) ?? null;
                    return (
                        <WrittenExam
                            key={`${lesson.id}-${submission?.id ?? "nueva"}`}
                            courseId={classroom.id}
                            lessonId={lesson.id}
                            requireFiles={lesson.adjuntos_obligatorios ?? false}
                            submission={submission}
                            onSubmitted={replace}
                        />
                    );
                }}
                renderDiscussion={(lesson) => <LessonDiscussion key={lesson.id} courseId={classroom.id} lessonId={lesson.id} />}
            />

            <section className="pt-6 border-t border-border flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                <p className="text-[14px] text-muted">Si sales del curso se borra tu avance.</p>
                <ConfirmButton
                    label="Salir del curso"
                    question="¿Salir y borrar tu avance?"
                    confirmLabel="Sí, salir"
                    onConfirm={leave}
                />
            </section>
            {leaveError && <Alert message={leaveError} />}
        </div>
    );
}
