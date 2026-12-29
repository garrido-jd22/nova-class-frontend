"use client";

import { Check, CircleCheck, CircleX, ClipboardCheck, RotateCcw, X } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import { useLessonQuiz } from "@/hooks/use-lesson-quiz";
import type { AttemptResult, StudentQuiz } from "@/interfaces/quiz.interface";
import { plural } from "@/lib/format";

interface LessonQuizProps {
    courseId: string;
    lessonId: string;
    /** Al aprobar: el aula se recarga para mostrar el avance. */
    onLessonCompleted: () => void;
}

function attemptsText(quiz: StudentQuiz): string {
    if (quiz.intentos_maximos === null) return "Intentos ilimitados";
    return `${quiz.intentos_usados} de ${plural(quiz.intentos_maximos, "intento", "intentos")} usados`;
}

function ResultView({ quiz, result }: { quiz: StudentQuiz; result: AttemptResult }) {
    const { intento } = result;
    const corrections = new Map(result.preguntas.map((correccion) => [correccion.pregunta_id, correccion]));

    return (
        <div className="space-y-4">
            <div
                role="status"
                className={`p-4 sm:p-5 rounded-2xl border flex items-start gap-3 ${
                    intento.aprobado
                        ? "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                        : "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-900/60 dark:bg-amber-950/40 dark:text-amber-200"
                }`}
            >
                {intento.aprobado ? (
                    <CircleCheck aria-hidden="true" className="w-6 h-6 shrink-0" />
                ) : (
                    <CircleX aria-hidden="true" className="w-6 h-6 shrink-0" />
                )}
                <div>
                    <p className="text-[17px] font-semibold">
                        {intento.aprobado ? "¡Aprobaste!" : "Aún no apruebas"} · {intento.puntaje}%
                    </p>
                    <p className="text-[14px]">
                        Acertaste {intento.aciertos} de {intento.total_preguntas}. Necesitas {quiz.puntaje_aprobacion}% para aprobar.
                    </p>
                </div>
            </div>

            <ol className="space-y-3">
                {quiz.preguntas.map((pregunta, index) => {
                    const correccion = corrections.get(pregunta.id);
                    if (!correccion) return null;
                    const correctas = correccion.opciones_correctas ? new Set(correccion.opciones_correctas) : null;
                    return (
                        <li key={pregunta.id} className="p-4 rounded-2xl border border-border">
                            <p className="flex items-start gap-2 text-[15px] font-medium text-foreground">
                                {correccion.correcta ? (
                                    <Check aria-label="Correcta" className="w-5 h-5 shrink-0 text-emerald-600 dark:text-emerald-400" />
                                ) : (
                                    <X aria-label="Incorrecta" className="w-5 h-5 shrink-0 text-red-600 dark:text-red-400" />
                                )}
                                <span className="break-words min-w-0">
                                    {index + 1}. {pregunta.enunciado}
                                </span>
                            </p>
                            <ul className="mt-2 space-y-1.5 pl-7">
                                {pregunta.opciones.map((opcion) => {
                                    const elegida = correccion.opciones_elegidas.includes(opcion.id);
                                    const esCorrecta = correctas?.has(opcion.id) ?? false;
                                    if (!elegida && !esCorrecta) {
                                        return (
                                            <li key={opcion.id} className="text-[14px] text-muted break-words">
                                                {opcion.texto}
                                            </li>
                                        );
                                    }
                                    return (
                                        <li
                                            key={opcion.id}
                                            className={`text-[14px] break-words ${
                                                esCorrecta
                                                    ? "text-emerald-700 dark:text-emerald-400 font-medium"
                                                    : correctas
                                                      ? "text-red-700 dark:text-red-400"
                                                      : "text-foreground font-medium"
                                            }`}
                                        >
                                            {opcion.texto}
                                            <span className="ml-1.5 text-[12.5px] font-normal">
                                                {[elegida && "(tu respuesta)", esCorrecta && "(respuesta correcta)"].filter(Boolean).join(" ")}
                                            </span>
                                        </li>
                                    );
                                })}
                            </ul>
                            {correccion.explicacion && (
                                <p className="mt-3 ml-7 p-3 rounded-xl bg-surface-muted text-[14px] text-foreground whitespace-pre-line break-words">
                                    {correccion.explicacion}
                                </p>
                            )}
                        </li>
                    );
                })}
            </ol>
        </div>
    );
}

/** Cuestionario de la lección en el aula: el estudiante responde y recibe su nota al instante. */
export default function LessonQuiz({ courseId, lessonId, onLessonCompleted }: LessonQuizProps) {
    const state = useLessonQuiz(courseId, lessonId, onLessonCompleted);
    const { quiz, result } = state;

    if (state.loading) return <div className="h-48 rounded-2xl bg-surface-muted animate-pulse" />;
    if (state.error || !quiz) return <Alert message={state.error?.message ?? "No fue posible cargar el cuestionario."} />;

    return (
        <section aria-labelledby="cuestionario-titulo" className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border space-y-5">
            <header className="flex flex-col sm:flex-row sm:items-start gap-2 sm:justify-between">
                <div>
                    <h3 id="cuestionario-titulo" className="inline-flex items-center gap-2 text-[17px] font-semibold text-foreground">
                        <ClipboardCheck aria-hidden="true" className="w-5 h-5 text-primary" /> Cuestionario
                    </h3>
                    <p className="mt-0.5 text-[13.5px] text-muted">
                        {plural(quiz.preguntas.length, "pregunta", "preguntas")} · aprueba con {quiz.puntaje_aprobacion}% ·{" "}
                        {attemptsText(quiz)}
                    </p>
                </div>
                {quiz.mejor_puntaje !== null && (
                    <p className="text-[13.5px] text-muted">
                        Mejor nota: <strong className="text-foreground">{quiz.mejor_puntaje}%</strong>
                    </p>
                )}
            </header>
            {quiz.instrucciones && !state.showingResult && (
                <p className="text-[15px] text-foreground whitespace-pre-line break-words">{quiz.instrucciones}</p>
            )}

            {state.showingResult && result ? (
                <>
                    <ResultView quiz={quiz} result={result} />
                    {state.canRetry ? (
                        <Button variant={result.intento.aprobado ? "secondary" : "primary"} onClick={state.retry} className="w-full sm:w-auto">
                            <RotateCcw aria-hidden="true" className="w-4 h-4" /> Intentar de nuevo
                        </Button>
                    ) : (
                        !quiz.aprobado && <Alert message="Ya usaste todos los intentos. Escríbele a tu docente si necesitas otra oportunidad." />
                    )}
                </>
            ) : (
                <form
                    noValidate
                    onSubmit={(event) => {
                        event.preventDefault();
                        state.submit();
                    }}
                    className="space-y-4"
                >
                    {quiz.preguntas.map((pregunta, index) => {
                        const multiple = pregunta.tipo === "opcion_multiple";
                        const chosen = state.answers[pregunta.id] ?? [];
                        return (
                            <fieldset key={pregunta.id} className="p-4 rounded-2xl border border-border">
                                <legend className="px-1 text-[15px] font-medium text-foreground break-words">
                                    {index + 1}. {pregunta.enunciado}
                                </legend>
                                {multiple && <p className="text-[13px] text-muted mb-2">Puedes marcar varias.</p>}
                                <div className="space-y-2">
                                    {pregunta.opciones.map((opcion) => (
                                        <label
                                            key={opcion.id}
                                            className="flex items-start gap-3 p-3 rounded-xl border border-border cursor-pointer hover:border-primary has-[:checked]:border-primary has-[:checked]:bg-primary-soft"
                                        >
                                            <input
                                                type={multiple ? "checkbox" : "radio"}
                                                name={`respuesta-${pregunta.id}`}
                                                checked={chosen.includes(opcion.id)}
                                                onChange={() => state.choose(pregunta.id, opcion.id, multiple)}
                                                className="mt-0.5 w-4 h-4 accent-primary cursor-pointer shrink-0"
                                            />
                                            <span className="text-[15px] text-foreground break-words min-w-0">{opcion.texto}</span>
                                        </label>
                                    ))}
                                </div>
                            </fieldset>
                        );
                    })}
                    {state.submitError && <Alert message={state.submitError} />}
                    <Button type="submit" loading={state.submitting} className="w-full sm:w-auto">
                        Enviar respuestas
                    </Button>
                </form>
            )}
        </section>
    );
}
