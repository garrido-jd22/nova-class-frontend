"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import ConfirmButton from "@/components/ui/confirm-button";
import FormField from "@/components/ui/form-field";
import FormSelect from "@/components/ui/form-select";
import FormTextarea from "@/components/ui/form-textarea";
import { ATTEMPT_LIMIT_OPTIONS, MAX_QUESTIONS } from "@/config/courses";
import { useQuizEditor } from "@/hooks/use-quiz-editor";
import { plural } from "@/lib/format";
import QuizQuestionEditor from "./quiz-question-editor";
import QuizResults from "./quiz-results";

interface QuizEditorProps {
    courseId: string;
    lessonId: string;
    onClose: () => void;
    /** Tras guardar o quitar el cuestionario, para refrescar el curso. */
    onChanged: (message: string) => void;
}

type Tab = "preguntas" | "resultados";

/** Cuestionario o examen de una lección, con los resultados de los estudiantes. */
export default function QuizEditor({ courseId, lessonId, onClose, onChanged }: QuizEditorProps) {
    const quiz = useQuizEditor(courseId, lessonId);
    const [tab, setTab] = useState<Tab>("preguntas");

    if (quiz.loading) return <div className="h-64 rounded-2xl bg-surface-muted animate-pulse" />;
    if (quiz.loadError) return <Alert message={quiz.loadError} />;

    return (
        <div className="space-y-5">
            {quiz.exists && (
                <div role="tablist" aria-label="Cuestionario" className="inline-flex p-1 rounded-full bg-surface-muted">
                    {(["preguntas", "resultados"] as const).map((value) => (
                        <button
                            key={value}
                            type="button"
                            role="tab"
                            aria-selected={tab === value}
                            onClick={() => setTab(value)}
                            className={`h-9 px-4 rounded-full text-[14px] font-medium cursor-pointer ${
                                tab === value ? "bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"
                            }`}
                        >
                            {value === "preguntas" ? "Preguntas" : "Resultados"}
                        </button>
                    ))}
                </div>
            )}

            {tab === "resultados" ? (
                <QuizResults courseId={courseId} lessonId={lessonId} />
            ) : (
                <form
                    noValidate
                    onSubmit={async (event) => {
                        const saved = await quiz.save(event);
                        if (saved) {
                            onChanged("Cuestionario guardado.");
                            onClose();
                        }
                    }}
                    className="space-y-5"
                >
                    <p className="text-[14px] text-muted">
                        El estudiante completa la lección al aprobar el cuestionario. Para un examen, crea una lección solo con
                        su cuestionario.
                    </p>

                    {quiz.totalAttempts > 0 && (
                        <Alert
                            tone="info"
                            message={`Ya hay ${plural(quiz.totalAttempts, "intento presentado", "intentos presentados")}. Si cambias las preguntas, esas notas se conservan.`}
                        />
                    )}

                    <div className="grid gap-4 sm:grid-cols-2">
                        <FormField
                            label="Nota mínima para aprobar (%)"
                            type="number"
                            inputMode="numeric"
                            min={1}
                            max={100}
                            value={quiz.puntaje}
                            onChange={(event) => quiz.setPuntaje(event.target.value)}
                            error={quiz.puntajeError}
                        />
                        <FormSelect
                            label="Intentos permitidos"
                            value={quiz.intentos}
                            options={ATTEMPT_LIMIT_OPTIONS}
                            onChange={(event) => quiz.setIntentos(event.target.value)}
                        />
                    </div>
                    <label className="flex items-start gap-3 cursor-pointer">
                        <input
                            type="checkbox"
                            checked={quiz.mostrarRespuestas}
                            onChange={(event) => quiz.setMostrarRespuestas(event.target.checked)}
                            className="mt-1 w-4 h-4 accent-primary cursor-pointer"
                        />
                        <span className="text-[14.5px] text-foreground">
                            Mostrar las respuestas correctas al terminar
                            <span className="block text-[13px] text-muted">
                                Si lo desactivas, el estudiante solo ve su nota y qué preguntas acertó.
                            </span>
                        </span>
                    </label>
                    <FormTextarea
                        label="Instrucciones (opcional)"
                        value={quiz.instrucciones}
                        onChange={(event) => quiz.setInstrucciones(event.target.value)}
                        rows={2}
                        maxLength={5000}
                    />

                    <div className="space-y-4">
                        {quiz.questions.map((question, index) => (
                            <QuizQuestionEditor
                                key={question.key}
                                question={question}
                                index={index}
                                total={quiz.questions.length}
                                error={quiz.errors[question.key]}
                                onText={(field, value) => quiz.setText(question.key, field, value)}
                                onType={(tipo) => quiz.setType(question.key, tipo)}
                                onOptionText={(optionKey, texto) => quiz.setOptionText(question.key, optionKey, texto)}
                                onToggleCorrect={(optionKey) => quiz.toggleCorrect(question.key, optionKey)}
                                onAddOption={() => quiz.addOption(question.key)}
                                onRemoveOption={(optionKey) => quiz.removeOption(question.key, optionKey)}
                                onMove={(direction) => quiz.moveQuestion(question.key, direction)}
                                onRemove={() => quiz.removeQuestion(question.key)}
                            />
                        ))}
                        {quiz.questions.length < MAX_QUESTIONS && (
                            <Button variant="secondary" size="sm" onClick={quiz.addQuestion}>
                                <Plus aria-hidden="true" className="w-4 h-4" /> Agregar pregunta
                            </Button>
                        )}
                    </div>

                    {quiz.formError && <Alert message={quiz.formError} />}

                    <div className="flex flex-col-reverse sm:flex-row sm:items-center gap-3 pt-3 border-t border-border">
                        {quiz.exists && (
                            <ConfirmButton
                                label="Quitar cuestionario"
                                question="¿Quitarlo junto con los intentos?"
                                confirmLabel="Sí, quitar"
                                disabled={quiz.deleting || quiz.saving}
                                onConfirm={async () => {
                                    if (await quiz.remove()) {
                                        onChanged("Cuestionario eliminado.");
                                        onClose();
                                    }
                                }}
                            />
                        )}
                        <div className="sm:ml-auto flex flex-col-reverse sm:flex-row gap-3">
                            <Button variant="secondary" onClick={onClose} disabled={quiz.saving}>
                                Cancelar
                            </Button>
                            <Button type="submit" loading={quiz.saving}>
                                Guardar cuestionario
                            </Button>
                        </div>
                    </div>
                </form>
            )}
        </div>
    );
}
