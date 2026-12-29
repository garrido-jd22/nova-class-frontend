"use client";

import { ArrowDown, ArrowUp, Plus, Trash2, X } from "lucide-react";
import Button from "@/components/ui/button";
import FormSelect from "@/components/ui/form-select";
import FormTextarea from "@/components/ui/form-textarea";
import { MAX_OPTIONS, QUESTION_TYPE_OPTIONS } from "@/config/courses";
import type { QuestionRow } from "@/hooks/use-quiz-editor";
import type { QuestionType } from "@/types/course.types";
import IconButton from "./icon-button";

interface QuizQuestionEditorProps {
    question: QuestionRow;
    index: number;
    total: number;
    error?: string;
    onText: (field: "enunciado" | "explicacion", value: string) => void;
    onType: (tipo: QuestionType) => void;
    onOptionText: (optionKey: number, texto: string) => void;
    onToggleCorrect: (optionKey: number) => void;
    onAddOption: () => void;
    onRemoveOption: (optionKey: number) => void;
    onMove: (direction: -1 | 1) => void;
    onRemove: () => void;
}

/** Una pregunta del cuestionario: enunciado, tipo, opciones con la(s) correcta(s) y explicación. */
export default function QuizQuestionEditor({
    question,
    index,
    total,
    error,
    onText,
    onType,
    onOptionText,
    onToggleCorrect,
    onAddOption,
    onRemoveOption,
    onMove,
    onRemove,
}: QuizQuestionEditorProps) {
    const number = index + 1;
    const multiple = question.tipo === "opcion_multiple";
    const fixed = question.tipo === "verdadero_falso";

    return (
        <section
            aria-labelledby={`pregunta-${question.key}-titulo`}
            aria-describedby={error ? `pregunta-${question.key}-error` : undefined}
            className={`p-4 rounded-2xl border space-y-4 ${error ? "border-red-400 dark:border-red-700" : "border-border"}`}
        >
            <div className="flex items-center justify-between gap-2">
                <h4 id={`pregunta-${question.key}-titulo`} className="text-[14px] font-semibold text-primary">
                    Pregunta {number}
                </h4>
                <div className="flex items-center gap-1">
                    <IconButton icon={ArrowUp} label={`Subir pregunta ${number}`} disabled={index === 0} onClick={() => onMove(-1)} />
                    <IconButton icon={ArrowDown} label={`Bajar pregunta ${number}`} disabled={index === total - 1} onClick={() => onMove(1)} />
                    <IconButton
                        icon={Trash2}
                        label={`Quitar pregunta ${number}`}
                        disabled={total === 1}
                        onClick={onRemove}
                        className="hover:!text-red-600"
                    />
                </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-[1fr_12rem]">
                <FormTextarea
                    label="Enunciado"
                    value={question.enunciado}
                    onChange={(event) => onText("enunciado", event.target.value)}
                    rows={2}
                    maxLength={2000}
                />
                <FormSelect
                    label="Tipo"
                    value={question.tipo}
                    options={QUESTION_TYPE_OPTIONS}
                    onChange={(event) => onType(event.target.value as QuestionType)}
                />
            </div>

            <div>
                <p className="text-[14px] font-medium text-foreground">Opciones</p>
                <p className="text-[13px] text-muted mb-2">
                    {multiple ? "Marca a la izquierda todas las opciones correctas." : "Marca a la izquierda la opción correcta."}
                </p>
                <ul className="space-y-2">
                    {question.opciones.map((opcion, optionIndex) => (
                        <li key={opcion.key} className="flex items-center gap-2">
                            <label className="shrink-0 flex items-center justify-center w-10 h-10 rounded-xl border border-border cursor-pointer has-[:checked]:border-emerald-500 has-[:checked]:bg-emerald-50 dark:has-[:checked]:bg-emerald-950/40">
                                <input
                                    type={multiple ? "checkbox" : "radio"}
                                    name={`correcta-${question.key}`}
                                    checked={opcion.es_correcta}
                                    onChange={() => onToggleCorrect(opcion.key)}
                                    aria-label={`La opción ${optionIndex + 1} de la pregunta ${number} es correcta`}
                                    className="w-4 h-4 accent-emerald-600 cursor-pointer"
                                />
                            </label>
                            <input
                                aria-label={`Texto de la opción ${optionIndex + 1} de la pregunta ${number}`}
                                value={opcion.texto}
                                onChange={(event) => onOptionText(opcion.key, event.target.value)}
                                readOnly={fixed}
                                maxLength={500}
                                placeholder={`Opción ${optionIndex + 1}`}
                                className="flex-1 min-w-0 h-10 px-3 rounded-xl bg-surface text-[14.5px] border border-border outline-none focus:border-primary read-only:bg-surface-muted"
                            />
                            {!fixed && (
                                <button
                                    type="button"
                                    onClick={() => onRemoveOption(opcion.key)}
                                    disabled={question.opciones.length <= 2}
                                    aria-label={`Quitar opción ${optionIndex + 1}`}
                                    className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center text-muted hover:text-red-600 cursor-pointer disabled:opacity-30 disabled:cursor-not-allowed"
                                >
                                    <X aria-hidden="true" className="w-4 h-4" />
                                </button>
                            )}
                        </li>
                    ))}
                </ul>
                {!fixed && question.opciones.length < MAX_OPTIONS && (
                    <Button variant="ghost" size="sm" onClick={onAddOption} className="mt-2 !px-2">
                        <Plus aria-hidden="true" className="w-4 h-4" /> Agregar opción
                    </Button>
                )}
            </div>

            <FormTextarea
                label="Explicación (opcional)"
                value={question.explicacion}
                onChange={(event) => onText("explicacion", event.target.value)}
                rows={2}
                maxLength={2000}
                hint="Se muestra al estudiante después de responder, si decides mostrar las respuestas."
            />

            {error && (
                <p id={`pregunta-${question.key}-error`} className="text-[13.5px] text-red-600 dark:text-red-400">
                    {error}
                </p>
            )}
        </section>
    );
}
