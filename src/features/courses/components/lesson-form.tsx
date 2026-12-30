"use client";

import type { ReactNode } from "react";
import { Link2, Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import FormTextarea from "@/components/ui/form-textarea";
import { MAX_RESOURCES } from "@/config/courses";
import { useLessonForm } from "@/hooks/use-lesson-form";
import { LESSON_TYPES } from "@/config/lesson-types";
import type { Lesson, LessonPayload } from "@/interfaces/course.interface";
import type { LessonType } from "@/types/course.types";
import YoutubeEmbed from "./youtube-embed";

interface LessonFormProps {
    lesson: Lesson | null;
    type: LessonType;
    onSave: (payload: LessonPayload) => Promise<boolean>;
    onCancel: () => void;
    /** Materiales PDF y videos: solo existen cuando la lección ya está guardada. */
    filesSlot?: ReactNode;
}

const SUBMIT_LABELS: Record<LessonType, { create: string; save: string; title: string }> = {
    leccion: { create: "Agregar lección", save: "Guardar lección", title: "Título de la lección" },
    cuestionario: { create: "Crear y agregar preguntas", save: "Guardar", title: "Título del cuestionario" },
    examen_escrito: { create: "Agregar examen", save: "Guardar examen", title: "Título del examen" },
};

/**
 * Datos de un elemento del contenido. Lección: texto, video de YouTube, PDF y videos subidos y enlaces.
 * Cuestionario: título y duración (las preguntas se editan aparte). Examen escrito: instrucciones
 * y si los archivos son obligatorios.
 */
export default function LessonForm({ lesson, type, onSave, onCancel, filesSlot }: LessonFormProps) {
    const form = useLessonForm(lesson, type, onSave);
    const labels = SUBMIT_LABELS[type];
    const isLesson = type === "leccion";

    return (
        <form noValidate onSubmit={form.handleSubmit} className="space-y-5">
            <p className="flex items-start gap-2.5 p-3 rounded-2xl bg-surface-muted text-[13.5px] text-muted">
                {(() => {
                    const Icon = LESSON_TYPES[type].icon;
                    return <Icon aria-hidden="true" className="w-[18px] h-[18px] mt-px shrink-0 text-primary" />;
                })()}
                {LESSON_TYPES[type].hint}
            </p>

            <FormField
                label={labels.title}
                value={form.titulo}
                onChange={(event) => form.setTitulo(event.target.value)}
                error={form.errors.titulo}
                maxLength={150}
                autoFocus
            />

            <div className={`grid gap-5 ${isLesson ? "sm:grid-cols-[1fr_9rem]" : "sm:grid-cols-[9rem]"}`}>
                {isLesson && (
                    <FormField
                        label="Video de YouTube (opcional)"
                        type="url"
                        inputMode="url"
                        value={form.videoUrl}
                        onChange={(event) => form.setVideoUrl(event.target.value)}
                        error={form.errors.url_video}
                        placeholder="https://www.youtube.com/watch?v=…"
                    />
                )}
                <FormField
                    label="Duración (min)"
                    type="number"
                    inputMode="numeric"
                    min={1}
                    max={600}
                    value={form.duracion}
                    onChange={(event) => form.setDuracion(event.target.value)}
                    error={form.errors.duracion}
                />
            </div>
            {isLesson && form.videoId && <YoutubeEmbed videoId={form.videoId} title="Vista previa del video" />}

            {type === "leccion" && (
                <FormTextarea
                    label="Contenido"
                    value={form.contenido}
                    onChange={(event) => form.setContenido(event.target.value)}
                    rows={8}
                    maxLength={50000}
                    hint="Explicación, instrucciones o lectura de la lección. Los saltos de línea se respetan."
                />
            )}

            {type === "examen_escrito" && (
                <>
                    <FormTextarea
                        label="Instrucciones del examen"
                        value={form.contenido}
                        onChange={(event) => form.setContenido(event.target.value)}
                        rows={8}
                        maxLength={50000}
                        hint="Qué debe responder el estudiante y qué archivos esperas. Los saltos de línea se respetan."
                    />
                    <label className="flex items-start gap-3 p-4 rounded-2xl border border-border cursor-pointer has-[:checked]:border-primary has-[:checked]:bg-primary-soft/40">
                        <input
                            type="checkbox"
                            checked={form.requireFiles}
                            onChange={(event) => form.setRequireFiles(event.target.checked)}
                            className="mt-1 w-4 h-4 accent-primary cursor-pointer"
                        />
                        <span className="text-[14.5px] text-foreground">
                            Los archivos son obligatorios
                            <span className="block text-[13px] text-muted">
                                El estudiante debe adjuntar al menos un archivo Word o PDF. Si lo desactivas, los archivos
                                son opcionales y puede responder solo con texto.
                            </span>
                        </span>
                    </label>
                </>
            )}

            {isLesson &&
                (filesSlot ?? (
                    <p className="p-3 rounded-2xl border border-dashed border-border text-[13.5px] text-muted">
                        Al agregar la lección podrás subir aquí sus materiales PDF y videos.
                    </p>
                ))}

            {isLesson && (
            <fieldset className="space-y-3">
                <legend className="text-[14px] font-medium text-foreground">Enlaces de apoyo</legend>
                <p className="text-[13px] text-muted -mt-1">
                    Enlaces a documentos, presentaciones o lecturas externas (Drive, OneDrive, sitios web…).
                </p>
                {form.recursos.map((row, index) => (
                    <div key={row.key} className="p-3 rounded-2xl border border-border space-y-2">
                        <div className="flex flex-col sm:flex-row gap-2">
                            <input
                                aria-label={`Nombre del material ${index + 1}`}
                                value={row.titulo}
                                onChange={(event) => form.changeResource(row.key, "titulo", event.target.value)}
                                placeholder="Nombre (ej. Guía de lectura)"
                                maxLength={150}
                                className="sm:w-56 h-10 px-3 rounded-xl bg-surface text-[14.5px] border border-border outline-none focus:border-primary"
                            />
                            <div className="flex-1 flex gap-2">
                                <div className="relative flex-1">
                                    <Link2 aria-hidden="true" className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                                    <input
                                        aria-label={`Enlace del material ${index + 1}`}
                                        type="url"
                                        inputMode="url"
                                        value={row.url}
                                        onChange={(event) => form.changeResource(row.key, "url", event.target.value)}
                                        placeholder="https://…"
                                        maxLength={500}
                                        className="w-full h-10 pl-9 pr-3 rounded-xl bg-surface text-[14.5px] border border-border outline-none focus:border-primary"
                                    />
                                </div>
                                <button
                                    type="button"
                                    onClick={() => form.removeResource(row.key)}
                                    aria-label={`Quitar material ${index + 1}`}
                                    className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border border-border text-muted hover:text-red-600 hover:border-red-400 cursor-pointer"
                                >
                                    <Trash2 aria-hidden="true" className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                        {form.errors.recursos?.[row.key] && (
                            <p className="text-[13px] text-red-600 dark:text-red-400">{form.errors.recursos[row.key]}</p>
                        )}
                    </div>
                ))}
                {form.recursos.length < MAX_RESOURCES && (
                    <Button variant="secondary" size="sm" onClick={form.addResource}>
                        <Plus aria-hidden="true" className="w-4 h-4" /> Agregar enlace
                    </Button>
                )}
            </fieldset>
            )}

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3 pt-2 border-t border-border">
                <Button variant="secondary" onClick={onCancel} disabled={form.submitting}>
                    Cancelar
                </Button>
                <Button type="submit" loading={form.submitting}>
                    {lesson ? labels.save : labels.create}
                </Button>
            </div>
        </form>
    );
}
