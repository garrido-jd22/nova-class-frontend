import Link from "next/link";
import { CircleHelp, MessageSquareReply } from "lucide-react";
import Avatar from "@/components/ui/avatar";
import { ROUTES } from "@/config/routes";
import type { PendingQuestions as PendingQuestionsData } from "@/interfaces/community.interface";
import { formatRelative, plural } from "@/lib/format";
import { serverGet } from "@/lib/server/api";

/** Preguntas de los estudiantes que ningún docente del curso ha respondido todavía. Se arma en el servidor. */
export default async function PendingQuestions() {
    const { data, error } = await serverGet<PendingQuestionsData>(
        "/comunidad/preguntas-pendientes",
        "No fue posible cargar las preguntas."
    );

    // Es un aviso: si falla o no hay preguntas, no ocupa espacio.
    if (error || !data || data.total === 0) return null;

    return (
        <section aria-labelledby="preguntas-pendientes" className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-amber-200 dark:border-amber-900/60">
            <h2 id="preguntas-pendientes" className="flex items-center gap-2 text-[17px] font-semibold text-foreground">
                <CircleHelp aria-hidden="true" className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                {plural(data.total, "pregunta sin responder", "preguntas sin responder")}
            </h2>
            <ul className="mt-4 divide-y divide-border">
                {data.preguntas.map((question) => (
                    <li key={question.id} className="py-3 first:pt-0 last:pb-0 flex flex-col sm:flex-row sm:items-center gap-3">
                        <div className="flex items-start gap-3 min-w-0 flex-1">
                            <Avatar name={question.autor.nombre_completo} src={question.autor.foto_url} />
                            <div className="min-w-0">
                                <p className="text-[13px] text-muted truncate">
                                    {question.autor.nombre_completo} · {question.curso_titulo} · {question.leccion_titulo} ·{" "}
                                    {formatRelative(question.creado_en)}
                                </p>
                                <p className="text-[15px] text-foreground line-clamp-2 break-words">{question.contenido}</p>
                            </div>
                        </div>
                        <Link
                            href={ROUTES.teacherCoursePreview(question.curso_id, question.leccion_id)}
                            className="inline-flex items-center gap-1.5 shrink-0 text-[14px] font-semibold text-primary hover:underline sm:ml-auto"
                        >
                            <MessageSquareReply aria-hidden="true" className="w-4 h-4" /> Responder
                            <span className="sr-only"> a {question.autor.nombre_completo}</span>
                        </Link>
                    </li>
                ))}
            </ul>
        </section>
    );
}
