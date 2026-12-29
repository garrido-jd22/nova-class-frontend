import Link from "next/link";
import {
    ArrowLeft,
    Award,
    CheckCircle2,
    CircleHelp,
    ClipboardCheck,
    Clock,
    MessageSquare,
    SearchX,
    TriangleAlert,
    TrendingUp,
    Users,
    type LucideIcon, FilePenLine } from "lucide-react";
import Alert from "@/components/ui/alert";
import Avatar from "@/components/ui/avatar";
import EmptyState from "@/components/ui/empty-state";
import { ROUTES } from "@/config/routes";
import type { CourseReport, QuestionStat, StudentReport } from "@/interfaces/report.interface";
import { formatRelative, plural } from "@/lib/format";
import type { ServerResult } from "@/lib/server/api";
import ReportMeter from "./report-meter";

function StatTile({ icon: Icon, label, value, hint }: { icon: LucideIcon; label: string; value: string; hint?: string }) {
    return (
        <div className="p-5 rounded-2xl bg-surface shadow-card border border-border">
            <div className="flex items-center gap-2 text-[13px] text-muted">
                <Icon aria-hidden="true" className="w-4 h-4" /> {label}
            </div>
            <p className="mt-2 text-2xl font-semibold tabular-nums text-foreground">{value}</p>
            {hint && <p className="mt-0.5 text-[13px] text-muted">{hint}</p>}
        </div>
    );
}

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
    return (
        <section className="p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border space-y-4">
            <div>
                <h2 className="text-lg font-semibold text-foreground">{title}</h2>
                {description && <p className="mt-1 text-[14px] text-muted">{description}</p>}
            </div>
            {children}
        </section>
    );
}

function EarlyAlerts({ report }: { report: CourseReport }) {
    const inactive = report.estudiantes.filter((s) => s.inactivo);
    const hard = report.cuestionarios.flatMap((q) =>
        q.preguntas.filter((p) => p.dificil).map((p) => ({ ...p, leccion: q.leccion_titulo }))
    );
    if (!inactive.length && !hard.length) {
        return <Alert tone="success" message="Sin alertas por ahora: nadie lleva mucho tiempo sin avanzar y ninguna pregunta la falla la mayoría." />;
    }
    return (
        <section
            aria-labelledby="alertas"
            className="p-5 sm:p-6 rounded-3xl border border-amber-200 bg-amber-50 dark:border-amber-900/60 dark:bg-amber-950/30 space-y-4"
        >
            <h2 id="alertas" className="flex items-center gap-2 text-lg font-semibold text-amber-900 dark:text-amber-200">
                <TriangleAlert aria-hidden="true" className="w-5 h-5" /> Alertas tempranas
            </h2>
            {inactive.length > 0 && (
                <div>
                    <p className="text-[14px] font-medium text-amber-900 dark:text-amber-200">
                        {plural(inactive.length, "estudiante lleva", "estudiantes llevan")} {report.dias_para_inactividad} días o más sin avanzar
                    </p>
                    <ul className="mt-2 flex flex-wrap gap-2">
                        {inactive.map((s) => (
                            <li key={s.id} className="inline-flex items-center gap-2 pl-1 pr-3 py-1 rounded-full bg-surface border border-border text-[13px] text-foreground">
                                <Avatar name={s.nombre_completo} src={s.foto_url} className="!w-6 !h-6 !text-[10px]" />
                                {s.nombre_completo} · {s.porcentaje}%
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {hard.length > 0 && (
                <div>
                    <p className="text-[14px] font-medium text-amber-900 dark:text-amber-200">
                        {plural(hard.length, "pregunta que falla", "preguntas que falla")} la mayoría
                    </p>
                    <ul className="mt-2 space-y-1.5 text-[14px] text-foreground">
                        {hard.map((p) => (
                            <li key={p.pregunta_id}>
                                <span className="font-medium">{p.enunciado}</span>{" "}
                                <span className="text-muted">
                                    · {p.leccion} · {p.porcentaje_acierto}% de acierto en {plural(p.respuestas, "respuesta", "respuestas")}
                                </span>
                            </li>
                        ))}
                    </ul>
                    <p className="mt-2 text-[13px] text-muted">Revisa si el enunciado es claro o si el tema necesita refuerzo en la lección.</p>
                </div>
            )}
        </section>
    );
}

function QuestionRow({ question }: { question: QuestionStat }) {
    return (
        <li className="grid gap-1.5 sm:grid-cols-[1fr_minmax(10rem,14rem)] sm:items-center sm:gap-4">
            <p className="text-[14px] text-foreground">
                {question.enunciado}
                {question.dificil && (
                    <span className="ml-2 inline-flex items-center gap-1 text-[12px] font-medium text-amber-700 dark:text-amber-300">
                        <TriangleAlert aria-hidden="true" className="w-3.5 h-3.5" /> Difícil
                    </span>
                )}
                <span className="block text-[12px] text-muted">{plural(question.respuestas, "respuesta", "respuestas")}</span>
            </p>
            <ReportMeter
                value={question.porcentaje_acierto}
                label={`Acierto en: ${question.enunciado}`}
                tone={question.dificil ? "warning" : "primary"}
            />
        </li>
    );
}

function StudentRow({ student }: { student: StudentReport }) {
    return (
        <li className="grid gap-2 py-3 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)_9rem] sm:items-center sm:gap-4">
            <div className="flex items-center gap-3 min-w-0">
                <Avatar name={student.nombre_completo} src={student.foto_url} />
                <div className="min-w-0">
                    <p className="text-[14px] font-medium text-foreground truncate">{student.nombre_completo}</p>
                    <p className="flex flex-wrap items-center gap-x-2 text-[12px] text-muted">
                        {student.completado && (
                            <span className="inline-flex items-center gap-1 text-emerald-700 dark:text-emerald-300">
                                <CheckCircle2 aria-hidden="true" className="w-3.5 h-3.5" /> Completó
                            </span>
                        )}
                        {student.certificado && (
                            <span className="inline-flex items-center gap-1">
                                <Award aria-hidden="true" className="w-3.5 h-3.5" /> Certificado
                            </span>
                        )}
                        {student.inactivo && (
                            <span className="inline-flex items-center gap-1 text-amber-700 dark:text-amber-300">
                                <TriangleAlert aria-hidden="true" className="w-3.5 h-3.5" /> Inactivo
                            </span>
                        )}
                    </p>
                </div>
            </div>
            <ReportMeter value={student.porcentaje} label={`Avance de ${student.nombre_completo}`} />
            <p className="text-[13px] text-muted sm:text-right">
                <Clock aria-hidden="true" className="inline w-3.5 h-3.5 mr-1 -mt-0.5" />
                {formatRelative(student.ultima_actividad)}
            </p>
        </li>
    );
}

/** Reporte del curso para sus docentes: resumen, alertas tempranas, avance por lección, cuestionarios y estudiantes. */
export default function CourseReportView({ id, result }: { id: string; result: ServerResult<CourseReport> }) {
    const { data, error } = result;

    const back = (
        <Link href={ROUTES.teacherCourse(id)} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
            <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Volver al curso
        </Link>
    );

    if (error?.status === 404 || error?.status === 403) {
        return (
            <div className="space-y-6">
                {back}
                <EmptyState icon={SearchX} title="No encontramos este curso" description="Puede que lo hayan eliminado o que no tengas permiso para verlo." />
            </div>
        );
    }
    if (error || !data) return <Alert message={error?.message ?? "No fue posible cargar el reporte."} />;

    const { resumen } = data;
    return (
        <div className="space-y-6">
            {back}
            <header>
                <p className="text-[13px] font-medium text-primary">Reporte del curso</p>
                <h1 className="mt-1 text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">{data.titulo}</h1>
            </header>

            {resumen.inscritos === 0 ? (
                <EmptyState icon={Users} title="Aún no hay estudiantes inscritos" description="Cuando alguien se inscriba, aquí verás su avance y las alertas tempranas." />
            ) : (
                <>
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
                        <StatTile icon={Users} label="Inscritos" value={String(resumen.inscritos)} hint={`${resumen.activos_7_dias} activos esta semana`} />
                        <StatTile icon={TrendingUp} label="Avance promedio" value={`${resumen.progreso_promedio}%`} />
                        <StatTile icon={CheckCircle2} label="Completaron" value={String(resumen.completaron)} hint={plural(resumen.certificados, "certificado", "certificados")} />
                        <StatTile
                            icon={CircleHelp}
                            label="Preguntas sin responder"
                            value={String(resumen.preguntas_sin_responder)}
                            hint={resumen.preguntas_sin_responder ? "En la comunidad de las lecciones" : undefined}
                        />
                    </div>

                    {resumen.entregas_por_revisar > 0 && (
                        <Link
                            href={ROUTES.teacherCourseSubmissions(data.curso_id)}
                            className="flex items-center gap-3 p-4 sm:p-5 rounded-2xl border border-primary/30 bg-primary-soft text-primary-soft-foreground hover:border-primary transition-colors"
                        >
                            <FilePenLine aria-hidden="true" className="w-5 h-5 shrink-0" />
                            <span className="flex-1 text-[15px] font-medium">
                                {plural(resumen.entregas_por_revisar, "entrega de examen espera", "entregas de examen esperan")} tu revisión
                            </span>
                            <span className="text-[14px] font-semibold">Revisar</span>
                        </Link>
                    )}

                    <EarlyAlerts report={data} />

                    <Section title="Avance por lección" description="Porcentaje de inscritos que completó cada lección. Una caída marca dónde se quedan.">
                        <ol className="space-y-3">
                            {data.lecciones.map((lesson, index) => (
                                <li key={lesson.leccion_id} className="grid gap-1.5 sm:grid-cols-[minmax(0,1fr)_minmax(10rem,14rem)] sm:items-center sm:gap-4">
                                    <div className="min-w-0">
                                        <p className="text-[14px] text-foreground truncate">
                                            <span className="text-muted tabular-nums">{index + 1}.</span> {lesson.titulo}
                                        </p>
                                        <p className="text-[12px] text-muted">
                                            {lesson.modulo} · {lesson.completaron} de {resumen.inscritos}
                                            {lesson.mensajes > 0 && (
                                                <>
                                                    {" "}· <MessageSquare aria-hidden="true" className="inline w-3 h-3 -mt-0.5" />{" "}
                                                    {plural(lesson.mensajes, "mensaje", "mensajes")}
                                                </>
                                            )}
                                        </p>
                                    </div>
                                    <ReportMeter value={lesson.porcentaje} label={`Completaron ${lesson.titulo}`} />
                                </li>
                            ))}
                        </ol>
                    </Section>

                    {data.cuestionarios.length > 0 && (
                        <Section title="Cuestionarios" description="Acierto por pregunta en todos los intentos.">
                            <div className="space-y-6">
                                {data.cuestionarios.map((quiz) => (
                                    <article key={quiz.leccion_id} aria-label={`Cuestionario de ${quiz.leccion_titulo}`} className="space-y-3">
                                        <div className="flex flex-wrap items-baseline justify-between gap-2">
                                            <h3 className="flex items-center gap-2 text-[15px] font-semibold text-foreground">
                                                <ClipboardCheck aria-hidden="true" className="w-4 h-4 text-muted" /> {quiz.leccion_titulo}
                                            </h3>
                                            <p className="text-[13px] text-muted">
                                                {quiz.aprobaron} de {quiz.presentaron} aprobaron (mínimo {quiz.puntaje_aprobacion}%)
                                                {quiz.promedio_mejor_puntaje !== null && ` · nota promedio ${quiz.promedio_mejor_puntaje}%`}
                                            </p>
                                        </div>
                                        {quiz.presentaron === 0 ? (
                                            <p className="text-[14px] text-muted">Nadie lo ha presentado todavía.</p>
                                        ) : (
                                            <ul className="space-y-3">
                                                {quiz.preguntas.map((question) => (
                                                    <QuestionRow key={question.pregunta_id} question={question} />
                                                ))}
                                            </ul>
                                        )}
                                    </article>
                                ))}
                            </div>
                        </Section>
                    )}

                    <Section title="Estudiantes" description="Primero quienes necesitan atención.">
                        <ul className="divide-y divide-border">
                            {data.estudiantes.map((student) => (
                                <StudentRow key={student.id} student={student} />
                            ))}
                        </ul>
                    </Section>
                </>
            )}
        </div>
    );
}
