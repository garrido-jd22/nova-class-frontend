"use client";

import { useRef, useState, type ChangeEvent } from "react";
import { Eye, EyeOff, FileText, Film, Trash2, Upload, X } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import ConfirmButton from "@/components/ui/confirm-button";
import ProgressBar from "@/components/ui/progress-bar";
import { LESSON_FILE_RULES, MAX_LESSON_FILES } from "@/config/courses";
import type { CourseDetail, LessonFile, LessonFileType } from "@/interfaces/course.interface";
import { formatFileSize } from "@/lib/format";
import { ApiError } from "@/lib/services/api.service";
import {
    confirmLessonUpload,
    deleteLessonFile,
    requestLessonUpload,
    uploadToStorage,
} from "@/lib/services/lesson-files.service";
import LessonVideo from "./lesson-video";
import PdfViewer from "./pdf-viewer";

type Run = (action: () => Promise<CourseDetail>, successMessage?: string) => Promise<boolean>;

interface Upload {
    name: string;
    percent: number;
    controller: AbortController;
}

interface LessonFilesManagerProps {
    courseId: string;
    lessonId: string;
    files: LessonFile[];
    run: Run;
}

const ICONS = { material: FileText, video: Film } as const;

/** Nombre del archivo sin extensión, como título inicial. */
function titleFrom(name: string): string {
    return (name.replace(/\.[^.]+$/, "").replace(/[_-]+/g, " ").trim() || "Archivo").slice(0, 150);
}

/**
 * Materiales PDF y videos de la lección. Se suben directo al almacenamiento (Cloudflare R2
 * en producción) con barra de progreso, y se pueden previsualizar antes de publicar.
 */
export default function LessonFilesManager({ courseId, lessonId, files, run }: LessonFilesManagerProps) {
    const [upload, setUpload] = useState<Upload | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [preview, setPreview] = useState<string | null>(null);
    const inputs = { material: useRef<HTMLInputElement>(null), video: useRef<HTMLInputElement>(null) };
    const full = files.length >= MAX_LESSON_FILES;

    const start = async (tipo: LessonFileType, file: File) => {
        const rules = LESSON_FILE_RULES[tipo];
        setError(null);
        if (!(rules.mimes as readonly string[]).includes(file.type)) {
            setError(`«${file.name}» no es un ${rules.label}.`);
            return;
        }
        if (file.size > rules.maxMb * 1024 * 1024) {
            setError(`«${file.name}» pesa ${formatFileSize(file.size)}; el máximo es ${rules.maxMb} MB.`);
            return;
        }
        const controller = new AbortController();
        setUpload({ name: file.name, percent: 0, controller });
        let ticketId: string | null = null;
        try {
            const ticket = await requestLessonUpload(courseId, lessonId, { tipo, titulo: titleFrom(file.name), file });
            ticketId = ticket.archivo_id;
            await uploadToStorage(
                ticket,
                file,
                (percent) => setUpload((current) => (current ? { ...current, percent } : current)),
                controller.signal
            );
            ticketId = null;
            await run(() => confirmLessonUpload(courseId, lessonId, ticket.archivo_id), tipo === "video" ? "Video subido." : "PDF subido.");
        } catch (err) {
            if (!(err instanceof DOMException && err.name === "AbortError")) {
                setError(err instanceof ApiError ? err.message : "No fue posible subir el archivo.");
            }
            // La subida quedó a medias: se borra el registro pendiente para no dejar basura.
            if (ticketId) void deleteLessonFile(courseId, lessonId, ticketId).catch(() => undefined);
        } finally {
            setUpload(null);
        }
    };

    const onPick = (tipo: LessonFileType) => (event: ChangeEvent<HTMLInputElement>) => {
        const file = event.target.files?.[0];
        event.target.value = "";
        if (file) void start(tipo, file);
    };

    return (
        <fieldset className="space-y-3">
            <legend className="text-[14px] font-medium text-foreground">Materiales PDF y videos</legend>
            <p className="text-[13px] text-muted -mt-1">
                PDF de hasta {LESSON_FILE_RULES.material.maxMb} MB y videos MP4 o WebM de hasta{" "}
                {LESSON_FILE_RULES.video.maxMb} MB. Los estudiantes los ven dentro de NovaClass, sin salir de la lección.
            </p>

            {files.length > 0 && (
                <ul className="space-y-2">
                    {files.map((file) => {
                        const Icon = ICONS[file.tipo];
                        const open = preview === file.id;
                        return (
                            <li key={file.id} className="p-3 rounded-2xl border border-border">
                                <div className="flex items-center gap-3">
                                    <span className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                                        <Icon aria-hidden="true" className="w-5 h-5" />
                                    </span>
                                    <span className="min-w-0 flex-1">
                                        <span className="block text-[14.5px] font-medium text-foreground truncate">{file.titulo}</span>
                                        <span className="block text-[12.5px] text-muted">
                                            {file.tipo === "video" ? "Video" : "PDF"} · {formatFileSize(file.tamano_bytes)}
                                        </span>
                                    </span>
                                    <Button
                                        variant="secondary"
                                        size="sm"
                                        onClick={() => setPreview(open ? null : file.id)}
                                        aria-expanded={open}
                                        aria-label={`${open ? "Ocultar" : "Ver"} ${file.titulo}`}
                                    >
                                        {open ? <EyeOff aria-hidden="true" className="w-4 h-4" /> : <Eye aria-hidden="true" className="w-4 h-4" />}
                                        <span className="hidden sm:inline">{open ? "Ocultar" : "Ver"}</span>
                                    </Button>
                                    <ConfirmButton
                                        label={<Trash2 aria-hidden="true" className="w-4 h-4" />}
                                        ariaLabel={`Eliminar ${file.titulo}`}
                                        question="¿Eliminar?"
                                        onConfirm={() =>
                                            void run(
                                                () => deleteLessonFile(courseId, lessonId, file.id),
                                                file.tipo === "video" ? "Video eliminado." : "PDF eliminado."
                                            )
                                        }
                                    />
                                </div>
                                {open &&
                                    (file.tipo === "video" ? (
                                        <div className="mt-3">
                                            <LessonVideo file={file} />
                                        </div>
                                    ) : (
                                        <PdfViewer file={file} onClose={() => setPreview(null)} />
                                    ))}
                            </li>
                        );
                    })}
                </ul>
            )}

            {upload && (
                <div className="p-3 rounded-2xl border border-primary/40 bg-primary-soft/30 space-y-2" aria-live="polite">
                    <div className="flex items-center gap-2">
                        <Upload aria-hidden="true" className="w-4 h-4 text-primary" />
                        <p className="min-w-0 flex-1 truncate text-[14px] text-foreground">
                            Subiendo «{upload.name}»… {upload.percent}%
                        </p>
                        <button
                            type="button"
                            onClick={() => upload.controller.abort()}
                            aria-label="Cancelar subida"
                            className="w-8 h-8 rounded-lg inline-flex items-center justify-center text-muted hover:text-foreground cursor-pointer"
                        >
                            <X aria-hidden="true" className="w-4 h-4" />
                        </button>
                    </div>
                    <ProgressBar value={upload.percent} label="Progreso de la subida" />
                </div>
            )}

            {error && <Alert message={error} />}

            {!full && !upload && (
                <div className="flex flex-wrap gap-2">
                    {(Object.keys(LESSON_FILE_RULES) as LessonFileType[]).map((tipo) => {
                        const Icon = ICONS[tipo];
                        return (
                            <span key={tipo}>
                                <input
                                    ref={inputs[tipo]}
                                    type="file"
                                    accept={LESSON_FILE_RULES[tipo].accept}
                                    onChange={onPick(tipo)}
                                    className="sr-only"
                                    tabIndex={-1}
                                    aria-hidden="true"
                                />
                                <Button variant="secondary" size="sm" onClick={() => inputs[tipo].current?.click()}>
                                    <Icon aria-hidden="true" className="w-4 h-4" />
                                    {tipo === "video" ? "Subir video" : "Subir PDF"}
                                </Button>
                            </span>
                        );
                    })}
                </div>
            )}
        </fieldset>
    );
}
