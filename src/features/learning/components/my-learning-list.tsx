import Link from "next/link";
import { Award, CheckCircle2, Compass, GraduationCap } from "lucide-react";
import Alert from "@/components/ui/alert";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import ProgressBar from "@/components/ui/progress-bar";
import { ROUTES } from "@/config/routes";
import CourseCover from "@/features/courses/components/course-cover";
import type { Enrollment } from "@/interfaces/learning.interface";
import { formatDate } from "@/lib/format";
import { serverGet } from "@/lib/server/api";

/** Cursos en los que el usuario está inscrito, con su avance. Se arma en el servidor (va dentro de <Suspense>). */
export default async function MyLearningList() {
    const { data: enrollments, error } = await serverGet<Enrollment[]>("/aprendizaje", "No fue posible cargar tus cursos.");

    if (error) return <Alert message={error.message} />;
    if (!enrollments?.length) {
        return (
            <EmptyState
                icon={GraduationCap}
                title="Todavía no te inscribes en ningún curso"
                description="Busca en el catálogo un curso que te interese e inscríbete para empezar."
                action={
                    <ButtonLink href={ROUTES.catalog}>
                        <Compass aria-hidden="true" className="w-4 h-4" /> Ir al catálogo
                    </ButtonLink>
                }
            />
        );
    }

    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {enrollments.map(({ curso, progreso, ultima_actividad, certificado_codigo }) => (
                <Link
                    key={curso.id}
                    href={ROUTES.classroom(curso.id)}
                    className="group flex flex-col rounded-2xl bg-surface shadow-card border border-border overflow-hidden hover:border-primary transition-colors"
                >
                    <CourseCover title={curso.titulo} imageUrl={curso.portada_url} className="h-28" />
                    <div className="flex-1 flex flex-col p-5">
                        <h3 className="text-[17px] font-semibold leading-snug text-foreground group-hover:text-primary break-words">
                            {curso.titulo}
                        </h3>
                        <p className="mt-1 text-[13.5px] text-muted truncate">Por {curso.docente}</p>
                        <div className="mt-auto pt-5">
                            <div className="flex items-baseline justify-between gap-3 text-[13.5px]">
                                {certificado_codigo ? (
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                                        <Award aria-hidden="true" className="w-4 h-4" /> Certificado obtenido
                                    </span>
                                ) : progreso.completado ? (
                                    <span className="inline-flex items-center gap-1.5 font-semibold text-emerald-700 dark:text-emerald-400">
                                        <CheckCircle2 aria-hidden="true" className="w-4 h-4" /> Completado
                                    </span>
                                ) : (
                                    <span className="text-muted">
                                        {progreso.lecciones_completadas} de {progreso.total_lecciones} lecciones
                                    </span>
                                )}
                                <span className="font-semibold text-foreground">{progreso.porcentaje}%</span>
                            </div>
                            <ProgressBar value={progreso.porcentaje} label={`Avance en ${curso.titulo}`} className="mt-2" />
                            <p className="mt-3 text-[12.5px] text-muted">Última actividad: {formatDate(ultima_actividad)}</p>
                        </div>
                    </div>
                </Link>
            ))}
        </div>
    );
}
