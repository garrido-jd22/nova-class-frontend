"use client";

import { useId, useRef } from "react";
import { FileText, MessageSquareText, Paperclip, Send, X } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormTextarea from "@/components/ui/form-textarea";
import { SUBMISSION_LIMITS } from "@/config/courses";
import SubmissionFiles from "@/features/submissions/components/submission-files";
import SubmissionStatusBadge from "@/features/submissions/components/submission-status-badge";
import { useWrittenExam } from "@/hooks/use-written-exam";
import type { Classroom, StudentSubmission } from "@/interfaces/learning.interface";
import { formatDate, formatFileSize } from "@/lib/format";

interface WrittenExamProps {
    courseId: string;
    lessonId: string;
    requireFiles: boolean;
    submission: StudentSubmission | null;
    onSubmitted: (classroom: Classroom) => void;
}

function SubmissionSummary({ submission }: { submission: StudentSubmission }) {
    return (
        <section className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-foreground">Tu entrega</h3>
                <SubmissionStatusBadge status={submission.estado} />
            </div>
            <p className="text-[13px] text-muted">
                Enviada el {formatDate(submission.fecha_entrega)}
                {submission.fecha_revision ? ` · Revisada el ${formatDate(submission.fecha_revision)}` : ""}
            </p>
            {submission.texto && (
                <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line break-words">{submission.texto}</p>
            )}
            <SubmissionFiles files={submission.archivos} />
            {submission.comentario && (
                <div className="p-4 rounded-2xl bg-surface-muted flex items-start gap-3">
                    <MessageSquareText aria-hidden="true" className="w-5 h-5 shrink-0 text-primary" />
                    <div>
                        <p className="text-[13px] font-semibold text-foreground">Comentario del docente</p>
                        <p className="text-[14.5px] text-foreground whitespace-pre-line break-words">{submission.comentario}</p>
                    </div>
                </div>
            )}
        </section>
    );
}

/** Examen escrito en el aula: el estudiante responde y ve el resultado de la revisión. */
export default function WrittenExam({ courseId, lessonId, requireFiles, submission, onSubmitted }: WrittenExamProps) {
    const exam = useWrittenExam(courseId, lessonId, requireFiles, onSubmitted);
    const inputRef = useRef<HTMLInputElement>(null);
    const filesHintId = useId();
    const canSubmit = !submission || submission.estado === "rechazada";

    return (
        <div className="space-y-4">
            {submission?.estado === "aprobada" && (
                <Alert tone="success" message="¡Aprobaste este examen! Ya cuenta en tu avance del curso." />
            )}
            {submission?.estado === "pendiente" && (
                <Alert tone="info" message="Tu entrega está en revisión. Te avisaremos cuando el docente la califique." />
            )}
            {submission && <SubmissionSummary submission={submission} />}

            {canSubmit && (
                <form noValidate onSubmit={exam.handleSubmit} className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border space-y-5">
                    <div>
                        <h3 className="text-[16px] font-semibold text-foreground">
                            {submission ? "Vuelve a entregar" : "Tu respuesta"}
                        </h3>
                        {submission && (
                            <p className="mt-1 text-[14px] text-muted">Revisa el comentario del docente y envía una nueva versión.</p>
                        )}
                    </div>

                    <FormTextarea
                        label="Respuesta escrita"
                        value={exam.text}
                        onChange={(event) => exam.setText(event.target.value)}
                        rows={8}
                        maxLength={SUBMISSION_LIMITS.maxTextLength}
                        hint={requireFiles ? "Opcional si adjuntas archivos." : "Escribe tu respuesta o adjunta un archivo."}
                    />

                    <div className="space-y-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                            <p className="text-[14px] font-medium text-foreground">
                                Archivos Word o PDF{" "}
                                <span className={requireFiles ? "text-primary" : "text-muted font-normal"}>
                                    ({requireFiles ? "obligatorio" : "opcional"})
                                </span>
                            </p>
                            <p id={filesHintId} className="text-[13px] text-muted">
                                Hasta {SUBMISSION_LIMITS.maxFiles} archivos de {SUBMISSION_LIMITS.maxFileMb} MB
                            </p>
                        </div>
                        <input
                            ref={inputRef}
                            type="file"
                            multiple
                            accept={SUBMISSION_LIMITS.accept}
                            className="sr-only"
                            tabIndex={-1}
                            aria-hidden="true"
                            onChange={(event) => {
                                exam.addFiles(event.target.files);
                                event.target.value = "";
                            }}
                        />
                        <button
                            type="button"
                            onClick={() => inputRef.current?.click()}
                            aria-describedby={filesHintId}
                            className="w-full flex flex-col items-center justify-center gap-1.5 py-6 px-4 rounded-2xl border-2 border-dashed border-border text-center hover:border-primary hover:bg-primary-soft/30 transition-colors cursor-pointer"
                        >
                            <Paperclip aria-hidden="true" className="w-6 h-6 text-primary" />
                            <span className="text-[15px] font-semibold text-foreground">Adjuntar archivos</span>
                            <span className="text-[13px] text-muted">.pdf, .doc o .docx</span>
                        </button>
                        {exam.files.length > 0 && (
                            <ul className="space-y-2">
                                {exam.files.map((file, index) => (
                                    <li key={`${file.name}-${file.size}`} className="flex items-center gap-3 p-3 rounded-2xl border border-border">
                                        <FileText aria-hidden="true" className="w-5 h-5 shrink-0 text-primary" />
                                        <span className="min-w-0 flex-1">
                                            <span className="block text-[14px] font-medium text-foreground truncate">{file.name}</span>
                                            <span className="block text-[12.5px] text-muted">{formatFileSize(file.size)}</span>
                                        </span>
                                        <button
                                            type="button"
                                            onClick={() => exam.removeFile(index)}
                                            aria-label={`Quitar ${file.name}`}
                                            className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center border border-border text-muted hover:text-red-600 hover:border-red-400 cursor-pointer"
                                        >
                                            <X aria-hidden="true" className="w-4 h-4" />
                                        </button>
                                    </li>
                                ))}
                            </ul>
                        )}
                    </div>

                    {exam.error && <Alert message={exam.error} />}

                    <div className="flex justify-end">
                        <Button type="submit" loading={exam.submitting} className="w-full sm:w-auto">
                            <Send aria-hidden="true" className="w-4 h-4" /> Enviar entrega
                        </Button>
                    </div>
                </form>
            )}
        </div>
    );
}
