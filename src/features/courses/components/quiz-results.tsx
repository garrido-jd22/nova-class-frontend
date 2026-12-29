"use client";

import { CheckCircle2, CircleX, Users } from "lucide-react";
import Alert from "@/components/ui/alert";
import EmptyState from "@/components/ui/empty-state";
import { useAsyncResource } from "@/hooks/use-async-resource";
import { formatDate, plural } from "@/lib/format";
import { getQuizResults } from "@/lib/services/quiz.service";

/** Mejor nota de cada estudiante en el cuestionario de una lección. */
export default function QuizResults({ courseId, lessonId }: { courseId: string; lessonId: string }) {
    const { data, error, loading } = useAsyncResource(
        `${courseId}:${lessonId}`,
        () => getQuizResults(courseId, lessonId),
        "No fue posible cargar los resultados."
    );

    if (loading) return <div className="h-40 rounded-2xl bg-surface-muted animate-pulse" />;
    if (error || !data) return <Alert message={error?.message ?? "No fue posible cargar los resultados."} />;

    return (
        <div className="space-y-4">
            <dl className="grid grid-cols-3 gap-2">
                {[
                    { label: "Inscritos", value: data.total_inscritos },
                    { label: "Presentaron", value: data.presentaron },
                    { label: "Aprobaron", value: data.aprobaron },
                ].map((item) => (
                    <div key={item.label} className="p-3 rounded-2xl bg-surface-muted text-center">
                        <dt className="text-[12.5px] text-muted">{item.label}</dt>
                        <dd className="text-xl font-semibold text-foreground">{item.value}</dd>
                    </div>
                ))}
            </dl>
            <p className="text-[13.5px] text-muted">Nota mínima para aprobar: {data.puntaje_aprobacion}%.</p>

            {data.estudiantes.length === 0 ? (
                <EmptyState icon={Users} title="Aún nadie lo presenta" description="Aquí verás la mejor nota de cada estudiante." />
            ) : (
                <ul className="divide-y divide-border rounded-2xl border border-border">
                    {data.estudiantes.map((resultado) => (
                        <li key={resultado.estudiante.id} className="p-3 sm:px-4 flex items-center gap-3">
                            {resultado.aprobado ? (
                                <CheckCircle2 aria-label="Aprobó" className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                                <CircleX aria-label="No ha aprobado" className="w-5 h-5 shrink-0 text-muted" />
                            )}
                            <div className="min-w-0 flex-1">
                                <p className="text-[14.5px] font-medium text-foreground truncate">{resultado.estudiante.nombre_completo}</p>
                                <p className="text-[12.5px] text-muted truncate">
                                    {plural(resultado.intentos, "intento", "intentos")} · último {formatDate(resultado.ultimo_intento)}
                                </p>
                            </div>
                            <span className="text-[16px] font-semibold text-foreground">{resultado.mejor_puntaje}%</span>
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
}
