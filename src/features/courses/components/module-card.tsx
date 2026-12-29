"use client";

import { useState } from "react";
import { AlertTriangle, ArrowDown, ArrowUp, ClipboardCheck, FileText, Link2, Paperclip, Pencil, PlayCircle, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/button";
import ConfirmButton from "@/components/ui/confirm-button";
import { LESSON_TYPE_ORDER, LESSON_TYPES } from "@/config/lesson-types";
import type { CourseModule, Lesson, ModulePayload } from "@/interfaces/course.interface";
import type { LessonType } from "@/types/course.types";
import IconButton from "./icon-button";
import ModuleForm from "./module-form";

interface ModuleCardProps {
    module: CourseModule;
    index: number;
    total: number;
    busy: boolean;
    onUpdate: (payload: ModulePayload) => Promise<boolean>;
    onDelete: () => void;
    onMove: (direction: -1 | 1) => void;
    onAddLesson: (type: LessonType) => void;
    onEditLesson: (lesson: Lesson) => void;
    onEditQuiz: (lesson: Lesson) => void;
    onDeleteLesson: (lesson: Lesson) => void;
    onMoveLesson: (lesson: Lesson, direction: -1 | 1) => void;
}

const TYPE_CHIP: Record<LessonType, string> = {
    leccion: "bg-primary-soft text-primary-soft-foreground",
    cuestionario: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    examen_escrito: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
};

/** Un módulo con su contenido (lecciones, cuestionarios y exámenes) y las acciones para editarlo y ordenarlo. */
export default function ModuleCard({
    module,
    index,
    total,
    busy,
    onUpdate,
    onDelete,
    onMove,
    onAddLesson,
    onEditLesson,
    onEditQuiz,
    onDeleteLesson,
    onMoveLesson,
}: ModuleCardProps) {
    const [editing, setEditing] = useState(false);

    return (
        <section className="rounded-2xl bg-surface shadow-card border border-border">
            <header className="p-4 sm:p-5 border-b border-border">
                {editing ? (
                    <ModuleForm
                        initial={{ titulo: module.titulo, descripcion: module.descripcion }}
                        submitLabel="Guardar módulo"
                        onCancel={() => setEditing(false)}
                        onSave={async (payload) => {
                            const ok = await onUpdate(payload);
                            if (ok) setEditing(false);
                            return ok;
                        }}
                    />
                ) : (
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                        <div className="min-w-0 flex-1">
                            <p className="text-[12.5px] font-semibold text-primary">Módulo {index + 1}</p>
                            <h3 className="text-[17px] font-semibold text-foreground break-words">{module.titulo}</h3>
                            {module.descripcion && (
                                <p className="mt-1 text-[14px] text-muted whitespace-pre-line">{module.descripcion}</p>
                            )}
                        </div>
                        <div className="flex flex-wrap items-center gap-2">
                            <IconButton icon={ArrowUp} label="Subir módulo" disabled={busy || index === 0} onClick={() => onMove(-1)} />
                            <IconButton icon={ArrowDown} label="Bajar módulo" disabled={busy || index === total - 1} onClick={() => onMove(1)} />
                            <IconButton icon={Pencil} label="Editar módulo" disabled={busy} onClick={() => setEditing(true)} />
                            <ConfirmButton
                                label={<Trash2 aria-hidden="true" className="w-[18px] h-[18px]" />}
                                ariaLabel="Eliminar módulo"
                                question="¿Eliminar el módulo y todo su contenido?"
                                disabled={busy}
                                onConfirm={onDelete}
                                className="!w-10 !h-10 !px-0 !rounded-xl shadow-sm"
                            />
                        </div>
                    </div>
                )}
            </header>

            {module.lecciones.length > 0 ? (
                <ol className="divide-y divide-border">
                    {module.lecciones.map((lesson, lessonIndex) => {
                        const meta = LESSON_TYPES[lesson.tipo];
                        const TypeIcon = meta.icon;
                        const noun = meta.label.toLowerCase();
                        const missingQuestions = lesson.tipo === "cuestionario" && !lesson.tiene_cuestionario;
                        return (
                            <li key={lesson.id} className="px-4 sm:px-5 py-3.5 flex flex-col md:flex-row md:items-center gap-3">
                                <div className="flex items-start gap-3 min-w-0 flex-1">
                                    <span
                                        className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center ${TYPE_CHIP[lesson.tipo]}`}
                                        title={meta.label}
                                    >
                                        <TypeIcon aria-hidden="true" className="w-5 h-5" strokeWidth={1.9} />
                                    </span>
                                    <div className="min-w-0">
                                        <p className="text-[12.5px] font-semibold text-muted">
                                            {lessonIndex + 1}. {meta.label}
                                        </p>
                                        <p className="text-[15.5px] font-medium text-foreground break-words">{lesson.titulo}</p>
                                        <div className="mt-0.5 flex flex-wrap gap-x-3 gap-y-0.5 text-[12.5px] text-muted">
                                            {lesson.video_youtube_id && (
                                                <span className="inline-flex items-center gap-1">
                                                    <PlayCircle aria-hidden="true" className="w-3.5 h-3.5" /> Video
                                                </span>
                                            )}
                                            {lesson.tipo === "leccion" && lesson.contenido.trim() && (
                                                <span className="inline-flex items-center gap-1">
                                                    <FileText aria-hidden="true" className="w-3.5 h-3.5" /> Texto
                                                </span>
                                            )}
                                            {lesson.recursos.length > 0 && (
                                                <span className="inline-flex items-center gap-1">
                                                    <Link2 aria-hidden="true" className="w-3.5 h-3.5" /> {lesson.recursos.length} material
                                                    {lesson.recursos.length === 1 ? "" : "es"}
                                                </span>
                                            )}
                                            {lesson.tipo === "examen_escrito" && (
                                                <span className="inline-flex items-center gap-1">
                                                    <Paperclip aria-hidden="true" className="w-3.5 h-3.5" />
                                                    {lesson.adjuntos_obligatorios ? "Archivos obligatorios" : "Archivos opcionales"}
                                                </span>
                                            )}
                                            {missingQuestions && (
                                                <span className="inline-flex items-center gap-1 font-medium text-amber-700 dark:text-amber-400">
                                                    <AlertTriangle aria-hidden="true" className="w-3.5 h-3.5" /> Sin preguntas
                                                </span>
                                            )}
                                            {lesson.duracion_minutos ? <span>{lesson.duracion_minutos} min</span> : null}
                                        </div>
                                    </div>
                                </div>
                                <div className="flex flex-wrap items-center gap-2 pl-[3.25rem] md:pl-0">
                                    {lesson.tipo === "cuestionario" && (
                                        <Button
                                            variant={missingQuestions ? "primary" : "secondary"}
                                            size="sm"
                                            disabled={busy}
                                            onClick={() => onEditQuiz(lesson)}
                                            className="!h-10"
                                        >
                                            <ClipboardCheck aria-hidden="true" className="w-4 h-4" />
                                            {missingQuestions ? "Agregar preguntas" : "Editar preguntas"}
                                        </Button>
                                    )}
                                    <IconButton
                                        icon={ArrowUp}
                                        label={`Subir ${noun}`}
                                        disabled={busy || lessonIndex === 0}
                                        onClick={() => onMoveLesson(lesson, -1)}
                                    />
                                    <IconButton
                                        icon={ArrowDown}
                                        label={`Bajar ${noun}`}
                                        disabled={busy || lessonIndex === module.lecciones.length - 1}
                                        onClick={() => onMoveLesson(lesson, 1)}
                                    />
                                    <IconButton icon={Pencil} label={`Editar ${noun}`} disabled={busy} onClick={() => onEditLesson(lesson)} />
                                    <ConfirmButton
                                        label={<Trash2 aria-hidden="true" className="w-[18px] h-[18px]" />}
                                        ariaLabel={`Eliminar ${noun}`}
                                        question={`¿Eliminar ${lesson.tipo === "leccion" ? "la lección" : lesson.tipo === "cuestionario" ? "el cuestionario" : "el examen"}?`}
                                        disabled={busy}
                                        onConfirm={() => onDeleteLesson(lesson)}
                                        className="!w-10 !h-10 !px-0 !rounded-xl shadow-sm"
                                    />
                                </div>
                            </li>
                        );
                    })}
                </ol>
            ) : (
                <p className="px-5 py-4 text-[14px] text-muted">Este módulo aún no tiene contenido.</p>
            )}

            <div className="p-3 sm:p-4 border-t border-border">
                <p className="mb-2.5 text-[13px] font-medium text-muted">Agregar al módulo</p>
                <div className="grid gap-2 sm:grid-cols-3">
                    {LESSON_TYPE_ORDER.map((type) => {
                        const { icon: Icon, addLabel } = LESSON_TYPES[type];
                        return (
                            <Button key={type} variant="secondary" onClick={() => onAddLesson(type)} disabled={busy} className="w-full">
                                <Plus aria-hidden="true" className="w-4 h-4" />
                                <Icon aria-hidden="true" className="w-4 h-4" /> {addLabel}
                            </Button>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
