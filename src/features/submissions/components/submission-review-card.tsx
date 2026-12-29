"use client";

import { useState } from "react";
import { CircleCheck, CircleX, MessageSquareText } from "lucide-react";
import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import FormTextarea from "@/components/ui/form-textarea";
import type { ReviewPayload, TeacherSubmission } from "@/interfaces/submission.interface";
import { formatDate } from "@/lib/format";
import SubmissionFiles from "./submission-files";
import SubmissionStatusBadge from "./submission-status-badge";

interface SubmissionReviewCardProps {
    submission: TeacherSubmission;
    busy: boolean;
    onReview: (payload: ReviewPayload) => Promise<boolean>;
}

/** Una entrega con su respuesta, archivos y la decisión del docente. */
export default function SubmissionReviewCard({ submission, busy, onReview }: SubmissionReviewCardProps) {
    const [comment, setComment] = useState("");
    const [error, setError] = useState<string | undefined>();
    const pending = submission.estado === "pendiente";

    const decide = async (approved: boolean) => {
        if (!approved && !comment.trim()) {
            setError("Explica al estudiante por qué se desaprueba la entrega.");
            return;
        }
        setError(undefined);
        await onReview({ aprobada: approved, comentario: comment.trim() });
    };

    return (
        <article className="p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-start gap-3 sm:justify-between">
                <div className="flex items-center gap-3 min-w-0">
                    <Avatar name={submission.estudiante.nombre_completo} src={submission.estudiante.foto_url} size="md" />
                    <div className="min-w-0">
                        <p className="text-[16px] font-semibold text-foreground truncate">{submission.estudiante.nombre_completo}</p>
                        <p className="text-[13.5px] text-muted break-words">
                            {submission.leccion_titulo} · Entrega {submission.intento} · {formatDate(submission.fecha_entrega)}
                        </p>
                    </div>
                </div>
                <SubmissionStatusBadge status={submission.estado} />
            </header>

            {submission.texto ? (
                <div className="p-4 rounded-2xl bg-surface-muted">
                    <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line break-words">{submission.texto}</p>
                </div>
            ) : (
                <p className="text-[14px] text-muted">El estudiante no escribió texto; revisa sus archivos.</p>
            )}

            <SubmissionFiles files={submission.archivos} />

            {pending ? (
                <div className="pt-4 border-t border-border space-y-3">
                    <FormTextarea
                        label="Comentario para el estudiante"
                        value={comment}
                        onChange={(event) => setComment(event.target.value)}
                        rows={3}
                        maxLength={5000}
                        error={error}
                        hint="Opcional al aprobar. Obligatorio al desaprobar."
                    />
                    <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                        <Button variant="secondary" disabled={busy} onClick={() => decide(false)}>
                            <CircleX aria-hidden="true" className="w-4 h-4" /> Desaprobar
                        </Button>
                        <Button loading={busy} onClick={() => decide(true)}>
                            <CircleCheck aria-hidden="true" className="w-4 h-4" /> Aprobar
                        </Button>
                    </div>
                </div>
            ) : (
                submission.comentario && (
                    <div className="p-4 rounded-2xl border border-border flex items-start gap-3">
                        <MessageSquareText aria-hidden="true" className="w-5 h-5 shrink-0 text-primary" />
                        <div className="min-w-0">
                            <p className="text-[13px] font-semibold text-foreground">
                                {submission.revisado_por ?? "Docente"} · {formatDate(submission.fecha_revision)}
                            </p>
                            <p className="text-[14.5px] text-foreground whitespace-pre-line break-words">{submission.comentario}</p>
                        </div>
                    </div>
                )
            )}
        </article>
    );
}
