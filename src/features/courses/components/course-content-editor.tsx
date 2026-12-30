"use client";

import { useState } from "react";
import dynamic from "next/dynamic";
import { Layers } from "lucide-react";
import Alert from "@/components/ui/alert";
import Dialog from "@/components/ui/dialog";
import EmptyState from "@/components/ui/empty-state";
import { LESSON_TYPES } from "@/config/lesson-types";
import type { CourseDetail, CourseModule, Lesson } from "@/interfaces/course.interface";
import type { LessonType } from "@/types/course.types";
import {
    createLesson,
    createModule,
    deleteLesson,
    deleteModule,
    getCourse,
    reorderLessons,
    reorderModules,
    updateLesson,
    updateModule,
} from "@/lib/services/courses.service";
import ModuleCard from "./module-card";
import ModuleForm from "./module-form";

// El formulario de contenido y el editor de preguntas solo se ven al abrir su ventana:
// su código se descarga aparte, y se adelanta cuando la persona se acerca a un módulo.
const loadLessonForm = () => import("./lesson-form");
const loadQuizEditor = () => import("./quiz-editor");
const loadFilesManager = () => import("./lesson-files-manager");
const DialogSkeleton = () => <div className="h-72 rounded-2xl bg-surface-muted animate-pulse" />;
const LessonForm = dynamic(loadLessonForm, { loading: DialogSkeleton });
const QuizEditor = dynamic(loadQuizEditor, { loading: DialogSkeleton });
const LessonFilesManager = dynamic(loadFilesManager, { loading: () => <div className="h-24 rounded-2xl bg-surface-muted animate-pulse" /> });

function preloadEditors() {
    void loadLessonForm();
    void loadQuizEditor();
    void loadFilesManager();
}

type Run = (action: () => Promise<CourseDetail>, successMessage?: string) => Promise<boolean>;

interface LessonTarget {
    module: CourseModule;
    lesson: Lesson | null;
    type: LessonType;
}

const NEW_TITLES: Record<LessonType, string> = {
    leccion: "Nueva lección",
    cuestionario: "Nuevo cuestionario",
    examen_escrito: "Nuevo examen escrito",
};

/** Mueve el elemento `index` una posición y devuelve los ids en el nuevo orden. */
function moveIds<T extends { id: string }>(items: T[], index: number, direction: -1 | 1): string[] {
    const ids = items.map((item) => item.id);
    const target = index + direction;
    [ids[index], ids[target]] = [ids[target], ids[index]];
    return ids;
}

interface CourseContentEditorProps {
    course: CourseDetail;
    busy: boolean;
    actionError: string | null;
    run: Run;
}

/** Estructura del curso: módulos y su contenido (lecciones, cuestionarios y exámenes), y su orden. */
export default function CourseContentEditor({ course, busy, actionError, run }: CourseContentEditorProps) {
    const [lessonTarget, setLessonTarget] = useState<LessonTarget | null>(null);
    const [quizLesson, setQuizLesson] = useState<Lesson | null>(null);
    const id = course.id;
    // Los archivos cambian mientras la ventana sigue abierta: se leen del curso actualizado.
    const editingId = lessonTarget?.lesson?.id;
    const editingFiles = editingId
        ? (course.modulos.flatMap((module) => module.lecciones).find((lesson) => lesson.id === editingId)?.archivos ?? [])
        : [];

    return (
        <div className="space-y-4">
            {course.modulos.length === 0 && (
                <EmptyState
                    icon={Layers}
                    title="Empieza por el primer módulo"
                    description="Los módulos agrupan tus lecciones, cuestionarios y exámenes. Puedes reordenarlos cuando quieras."
                />
            )}

            <div className="space-y-4" onPointerEnter={preloadEditors} onFocus={preloadEditors}>
                {course.modulos.map((module, index) => (
                    <ModuleCard
                        key={module.id}
                        module={module}
                        index={index}
                        total={course.modulos.length}
                        busy={busy}
                        onUpdate={(payload) => run(() => updateModule(id, module.id, payload), "Módulo actualizado.")}
                        onDelete={() => run(() => deleteModule(id, module.id), "Módulo eliminado.")}
                        onMove={(direction) => run(() => reorderModules(id, moveIds(course.modulos, index, direction)))}
                        onAddLesson={(type) => setLessonTarget({ module, lesson: null, type })}
                        onEditLesson={(lesson) => setLessonTarget({ module, lesson, type: lesson.tipo })}
                        onEditQuiz={setQuizLesson}
                        onDeleteLesson={(lesson) => run(() => deleteLesson(id, lesson.id), LESSON_TYPES[lesson.tipo].deleted)}
                        onMoveLesson={(lesson, direction) =>
                            run(() =>
                                reorderLessons(
                                    id,
                                    module.id,
                                    moveIds(module.lecciones, module.lecciones.indexOf(lesson), direction),
                                ),
                            )
                        }
                    />
                ))}
            </div>

            <section className="p-4 sm:p-5 rounded-2xl border border-dashed border-border">
                <h3 className="text-[16px] font-semibold text-foreground mb-3">Nuevo módulo</h3>
                <ModuleForm
                    submitLabel="Agregar módulo"
                    onSave={(payload) => run(() => createModule(id, payload), "Módulo agregado.")}
                />
            </section>

            <Dialog
                open={lessonTarget !== null}
                title={
                    lessonTarget?.lesson
                        ? `Editar ${LESSON_TYPES[lessonTarget.type].label.toLowerCase()}`
                        : `${lessonTarget ? NEW_TITLES[lessonTarget.type] : ""} · ${lessonTarget?.module.titulo ?? ""}`
                }
                onClose={() => setLessonTarget(null)}
            >
                {lessonTarget && actionError && (
                    <div className="mb-4">
                        <Alert message={actionError} />
                    </div>
                )}
                {lessonTarget && (
                    <LessonForm
                        key={lessonTarget.lesson?.id ?? `nueva-${lessonTarget.module.id}`}
                        lesson={lessonTarget.lesson}
                        type={lessonTarget.type}
                        onCancel={() => setLessonTarget(null)}
                        filesSlot={
                            editingId ? (
                                <LessonFilesManager courseId={id} lessonId={editingId} files={editingFiles} run={run} />
                            ) : undefined
                        }
                        onSave={async (payload) => {
                            const { lesson, module, type } = lessonTarget;
                            let created: Lesson | undefined;
                            const ok = await run(
                                async () => {
                                    if (lesson) return updateLesson(id, lesson.id, payload);
                                    const updated = await createLesson(id, module.id, payload);
                                    const before = new Set(module.lecciones.map((item) => item.id));
                                    created = updated.modulos
                                        .find((item) => item.id === module.id)
                                        ?.lecciones.find((item) => !before.has(item.id));
                                    return updated;
                                },
                                lesson ? "Cambios guardados." : LESSON_TYPES[type].added,
                            );
                            // Una lección nueva queda abierta para subirle enseguida sus PDF y videos.
                            if (ok) setLessonTarget(created && type === "leccion" ? { module, lesson: created, type } : null);
                            // Un cuestionario nuevo abre enseguida el editor de preguntas.
                            if (ok && created && type === "cuestionario") setQuizLesson(created);
                            return ok;
                        }}
                    />
                )}
            </Dialog>

            <Dialog
                open={quizLesson !== null}
                title={`Cuestionario · ${quizLesson?.titulo ?? ""}`}
                onClose={() => setQuizLesson(null)}
            >
                {quizLesson && (
                    <QuizEditor
                        key={quizLesson.id}
                        courseId={id}
                        lessonId={quizLesson.id}
                        onClose={() => setQuizLesson(null)}
                        onChanged={(message) => run(() => getCourse(id), message)}
                    />
                )}
            </Dialog>
        </div>
    );
}
