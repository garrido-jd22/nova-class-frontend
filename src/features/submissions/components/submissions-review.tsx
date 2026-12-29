"use client";

import { use } from "react";
import Link from "next/link";
import { ArrowLeft, Inbox } from "lucide-react";
import Alert from "@/components/ui/alert";
import EmptyState from "@/components/ui/empty-state";
import { ROUTES } from "@/config/routes";
import { useSubmissionsReview, type SubmissionFilter } from "@/hooks/use-submissions-review";
import SubmissionReviewCard from "./submission-review-card";

const FILTERS: { id: SubmissionFilter; label: string }[] = [
    { id: "pendiente", label: "Por revisar" },
    { id: "revisadas", label: "Revisadas" },
    { id: "todas", label: "Todas" },
];

/** Entregas de los exámenes escritos de un curso: el docente las aprueba o desaprueba. */
export default function SubmissionsReview({ params }: { params: Promise<{ id: string }> }) {
    const { id } = use(params);
    const review = useSubmissionsReview(id);

    return (
        <div className="space-y-6">
            <Link href={ROUTES.teacherCourse(id)} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Volver al editor
            </Link>
            <header>
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground">Entregas de exámenes</h1>
                <p className="mt-1 text-[15px] text-muted">
                    Lee la respuesta, descarga los archivos y decide. Al aprobar, el examen cuenta en el avance del estudiante.
                </p>
            </header>

            <div role="tablist" aria-label="Filtrar entregas" className="inline-flex p-1 rounded-full bg-surface-muted">
                {FILTERS.map((item) => (
                    <button
                        key={item.id}
                        type="button"
                        role="tab"
                        aria-selected={review.filter === item.id}
                        onClick={() => review.setFilter(item.id)}
                        className={`h-10 px-4 rounded-full text-[14.5px] font-medium transition-colors cursor-pointer ${
                            review.filter === item.id ? "bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"
                        }`}
                    >
                        {item.label}
                        {item.id === "pendiente" && review.pendingCount > 0 && (
                            <span className="ml-2 inline-flex items-center justify-center min-w-6 h-6 px-1.5 rounded-full bg-primary text-primary-foreground text-[12px] font-semibold">
                                {review.pendingCount}
                            </span>
                        )}
                    </button>
                ))}
            </div>

            {review.loading && <div className="h-64 rounded-3xl bg-surface-muted animate-pulse" />}
            {review.error && <Alert message={review.error.message} />}
            {review.items && review.visible.length === 0 && (
                <EmptyState
                    icon={Inbox}
                    title={review.filter === "pendiente" ? "No hay entregas por revisar" : "Todavía no hay entregas"}
                    description="Cuando un estudiante entregue un examen escrito, aparecerá aquí y te llegará una notificación."
                />
            )}
            <div className="space-y-4">
                {review.visible.map((submission) => (
                    <SubmissionReviewCard
                        key={submission.id}
                        submission={submission}
                        busy={review.reviewingId === submission.id}
                        onReview={(payload) => review.review(submission.id, payload)}
                    />
                ))}
            </div>
        </div>
    );
}
