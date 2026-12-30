"use client";

import { useState, type ReactNode } from "react";
import { Check, CheckCircle2, ChevronLeft, ChevronRight, ClipboardCheck, ExternalLink, FilePenLine, Lock } from "lucide-react";
import Button from "@/components/ui/button";
import { LESSON_TYPES } from "@/config/lesson-types";
import type { LessonFile, LessonResource } from "@/interfaces/course.interface";
import type { LessonType } from "@/types/course.types";
import { LessonPdfs, LessonVideos } from "./lesson-files";
import YoutubeEmbed from "./youtube-embed";

/** Lo mínimo que necesita el reproductor; sirve para la vista previa y para el aula. */
export interface PlayerLesson {
    id: string;
    tipo: LessonType;
    titulo: string;
    contenido: string;
    video_youtube_id: string | null;
    duracion_minutos: number | null;
    recursos: LessonResource[];
    /** Materiales PDF y videos subidos (se ven dentro de la plataforma). */
    archivos?: LessonFile[];
    completada?: boolean;
    bloqueada?: boolean;
    tiene_cuestionario?: boolean;
    adjuntos_obligatorios?: boolean;
}

export interface PlayerModule {
    id: string;
    titulo: string;
    lecciones: PlayerLesson[];
}

interface CoursePlayerProps {
    modules: PlayerModule[];
    /** Lección que se abre primero. Por defecto, la primera. */
    initialLessonId?: string | null;
    /** Si se pasa, se muestra el botón para marcar la lección como completada (aula del estudiante). */
    onToggleComplete?: (lessonId: string, completed: boolean) => Promise<boolean>;
    togglingLessonId?: string | null;
    /** Cuestionario en el aula. Sin esto (vista previa) solo se avisa que existe. */
    renderQuiz?: (lesson: PlayerLesson) => ReactNode;
    /** Formulario de entrega del examen escrito en el aula. Sin esto (vista previa) solo se describe. */
    renderExam?: (lesson: PlayerLesson) => ReactNode;
    /** Conversación debajo de la lección (no se muestra en lecciones bloqueadas). */
    renderDiscussion?: (lesson: PlayerLesson) => ReactNode;
}

function LessonIcon({ lesson }: { lesson: PlayerLesson }) {
    if (lesson.completada) return <CheckCircle2 aria-hidden="true" className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />;
    if (lesson.bloqueada) return <Lock aria-hidden="true" className="w-5 h-5 shrink-0 opacity-50" />;
    const Icon = LESSON_TYPES[lesson.tipo].icon;
    return <Icon aria-hidden="true" className="w-5 h-5 shrink-0" />;
}

function lessonStatus(lesson: PlayerLesson): string {
    if (lesson.completada) return " (completada)";
    if (lesson.bloqueada) return " (bloqueada)";
    return "";
}

/**
 * Vista del curso tal como lo armó el docente: temario a un lado y la lección elegida.
 * En móvil el temario va arriba como lista desplegable.
 */
export default function CoursePlayer({
    modules: allModules,
    initialLessonId,
    onToggleComplete,
    togglingLessonId,
    renderQuiz,
    renderExam,
    renderDiscussion,
}: CoursePlayerProps) {
    // Los módulos sin lecciones no se muestran al estudiante.
    const modules = allModules.filter((module) => module.lecciones.length > 0);
    const lessons = modules.flatMap((module) => module.lecciones);
    const [currentId, setCurrentId] = useState<string | null>(initialLessonId ?? lessons[0]?.id ?? null);
    const index = Math.max(0, lessons.findIndex((lesson) => lesson.id === currentId));
    const current: PlayerLesson | undefined = lessons[index];

    if (!current) {
        return <p className="text-[15px] text-muted">Este curso todavía no tiene lecciones.</p>;
    }

    const next = lessons[index + 1];
    const toggle = async () => {
        if (!onToggleComplete) return;
        const marking = !current.completada;
        const ok = await onToggleComplete(current.id, marking);
        // Al completar, avanza a la siguiente lección para no romper el ritmo.
        if (ok && marking && next) setCurrentId(next.id);
    };

    return (
        <div className="grid gap-6 lg:grid-cols-[17rem_minmax(0,1fr)] items-start">
            <aside className="lg:sticky lg:top-24">
                <label className="lg:hidden block">
                    <span className="block text-[13px] font-medium text-muted mb-1.5">Contenido del curso</span>
                    <select
                        value={current.id}
                        onChange={(event) => setCurrentId(event.target.value)}
                        className="w-full h-11 px-3 rounded-xl bg-surface text-foreground text-[15px] border border-border"
                    >
                        {modules.map((module, moduleIndex) => (
                            <optgroup key={module.id} label={`Módulo ${moduleIndex + 1}. ${module.titulo}`}>
                                {module.lecciones.map((lesson) => (
                                    <option key={lesson.id} value={lesson.id}>
                                        {lesson.titulo}
                                        {lessonStatus(lesson)}
                                    </option>
                                ))}
                            </optgroup>
                        ))}
                    </select>
                </label>

                <nav aria-label="Temario" className="hidden lg:block rounded-2xl bg-surface shadow-card border border-border overflow-hidden">
                    {modules.map((module, moduleIndex) => (
                        <div key={module.id} className="border-b border-border last:border-b-0">
                            <p className="px-4 pt-3.5 pb-1.5 text-[12.5px] font-semibold text-muted">
                                Módulo {moduleIndex + 1} · {module.titulo}
                            </p>
                            <ul className="px-2 pb-2.5 space-y-1">
                                {module.lecciones.map((lesson) => (
                                    <li key={lesson.id}>
                                        <button
                                            type="button"
                                            onClick={() => setCurrentId(lesson.id)}
                                            aria-current={lesson.id === current.id ? "true" : undefined}
                                            className={`w-full min-h-12 text-left flex items-center gap-3 px-3 py-2.5 rounded-xl border text-[15px] cursor-pointer transition-colors ${
                                                lesson.id === current.id
                                                    ? "bg-primary text-primary-foreground border-primary font-semibold shadow-sm"
                                                    : lesson.bloqueada
                                                      ? "text-muted border-transparent hover:bg-surface-muted"
                                                      : "text-foreground border-border bg-surface hover:border-primary hover:bg-primary-soft/40"
                                            }`}
                                        >
                                            <LessonIcon lesson={lesson} />
                                            <span className="break-words min-w-0">
                                                {lesson.titulo}
                                                <span className="sr-only">{lessonStatus(lesson)}</span>
                                            </span>
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        </div>
                    ))}
                </nav>
            </aside>

            <article className="min-w-0 space-y-5">
                <div>
                    <p className="text-[14px] font-medium text-muted">
                        {LESSON_TYPES[current.tipo].label} · {index + 1} de {lessons.length}
                        {current.duracion_minutos ? ` · ${current.duracion_minutos} min` : ""}
                    </p>
                    <h2 className="mt-1 text-2xl sm:text-[32px] sm:leading-tight font-semibold tracking-tight text-foreground break-words">{current.titulo}</h2>
                </div>

                {current.bloqueada ? (
                    <div className="py-12 px-6 flex flex-col items-center text-center rounded-2xl border border-dashed border-border">
                        <Lock aria-hidden="true" className="w-8 h-8 text-muted" strokeWidth={1.6} />
                        <p className="mt-3 text-[16px] font-semibold text-foreground">Contenido bloqueado</p>
                        <p className="mt-1 max-w-sm text-[14.5px] text-muted">
                            Este curso se recorre en orden. Completa lo anterior para abrirlo.
                        </p>
                    </div>
                ) : (
                    <>
                        {current.video_youtube_id && <YoutubeEmbed videoId={current.video_youtube_id} title={current.titulo} />}
                        {current.archivos && <LessonVideos key={`v-${current.id}`} files={current.archivos} />}

                        {current.contenido.trim() && (
                            <div className="p-5 sm:p-8 rounded-2xl bg-surface shadow-card border border-border">
                                {current.tipo === "examen_escrito" && (
                                    <h3 className="mb-2 text-[18px] font-semibold text-foreground">Instrucciones</h3>
                                )}
                                <p className="text-[16px] sm:text-[17.5px] leading-relaxed text-foreground whitespace-pre-line break-words">
                                    {current.contenido}
                                </p>
                            </div>
                        )}

                        {current.archivos && <LessonPdfs key={`p-${current.id}`} files={current.archivos} />}

                        {current.recursos.length > 0 && (
                            <section className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border">
                                <h3 className="text-[18px] font-semibold text-foreground">Enlaces</h3>
                                <ul className="mt-3 space-y-2">
                                    {current.recursos.map((resource) => (
                                        <li key={resource.id}>
                                            <a
                                                href={resource.url}
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                className="inline-flex items-center gap-2 text-[16px] font-medium text-primary hover:underline break-all"
                                            >
                                                <ExternalLink aria-hidden="true" className="w-4 h-4 shrink-0" />
                                                {resource.titulo}
                                            </a>
                                        </li>
                                    ))}
                                </ul>
                            </section>
                        )}

                        {current.tipo === "cuestionario" &&
                            (renderQuiz ? (
                                renderQuiz(current)
                            ) : (
                                <div className="p-4 sm:p-5 rounded-2xl border border-dashed border-border flex items-start gap-3">
                                    <ClipboardCheck aria-hidden="true" className="w-5 h-5 shrink-0 text-primary" />
                                    <p className="text-[14.5px] text-muted">
                                        {current.tiene_cuestionario
                                            ? "Los estudiantes responden aquí el cuestionario y lo completan al aprobarlo."
                                            : "Este cuestionario todavía no tiene preguntas."}
                                    </p>
                                </div>
                            ))}

                        {current.tipo === "examen_escrito" &&
                            (renderExam ? (
                                renderExam(current)
                            ) : (
                                <div className="p-4 sm:p-5 rounded-2xl border border-dashed border-border flex items-start gap-3">
                                    <FilePenLine aria-hidden="true" className="w-5 h-5 shrink-0 text-primary" />
                                    <p className="text-[14.5px] text-muted">
                                        Los estudiantes escriben aquí su respuesta
                                        {current.adjuntos_obligatorios ? " y deben adjuntar archivos Word o PDF" : " y pueden adjuntar archivos Word o PDF"}.
                                        Tú revisas la entrega en «Entregas» y la apruebas o desapruebas.
                                    </p>
                                </div>
                            ))}

                        {/* Cuestionarios y exámenes se completan al aprobarlos, no con el botón. */}
                        {onToggleComplete && current.tipo === "leccion" && (
                            <div className="p-4 sm:p-5 rounded-2xl bg-surface shadow-card border border-border flex flex-col sm:flex-row sm:items-center gap-3 sm:justify-between">
                                <p className="text-[14.5px] text-muted">
                                    {current.completada ? "Ya completaste esta lección." : "¿Terminaste esta lección?"}
                                </p>
                                <Button
                                    variant={current.completada ? "secondary" : "primary"}
                                    loading={togglingLessonId === current.id}
                                    onClick={toggle}
                                    className="w-full sm:w-auto"
                                >
                                    {current.completada ? (
                                        "Marcar como pendiente"
                                    ) : (
                                        <>
                                            <Check aria-hidden="true" className="w-4 h-4" /> Marcar como completada
                                        </>
                                    )}
                                </Button>
                            </div>
                        )}
                    </>
                )}

                <div className="flex items-center justify-between gap-3 pt-2">
                    <Button variant="secondary" disabled={index === 0} onClick={() => setCurrentId(lessons[index - 1].id)}>
                        <ChevronLeft aria-hidden="true" className="w-4 h-4" /> Anterior
                    </Button>
                    <Button variant={onToggleComplete ? "secondary" : "primary"} disabled={!next} onClick={() => next && setCurrentId(next.id)}>
                        Siguiente <ChevronRight aria-hidden="true" className="w-4 h-4" />
                    </Button>
                </div>

                {renderDiscussion && !current.bloqueada && renderDiscussion(current)}
            </article>
        </div>
    );
}
