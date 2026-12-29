"use client";

import { Plus, Trash2 } from "lucide-react";
import Button from "@/components/ui/button";

export interface RowField {
    name: string;
    label: string;
    placeholder?: string;
    type?: "text" | "url" | "year" | "textarea";
    /** Columnas que ocupa en escritorio, sobre 12. */
    span?: 2 | 3 | 4 | 5 | 6 | 8 | 12;
}

interface RepeatableRowsProps<R extends { key: number }> {
    rows: R[];
    fields: RowField[];
    itemLabel: string;
    addLabel: string;
    max: number;
    errors: Record<string, string>;
    errorPrefix: string;
    onAdd: () => void;
    onRemove: (key: number) => void;
    onChange: (key: number, field: string, value: string) => void;
}

// Clases completas para que Tailwind las detecte.
const SPANS = {
    2: "sm:col-span-2",
    3: "sm:col-span-3",
    4: "sm:col-span-4",
    5: "sm:col-span-5",
    6: "sm:col-span-6",
    8: "sm:col-span-8",
    12: "sm:col-span-12",
} as const;

const INPUT =
    "w-full h-10 px-3 rounded-xl bg-surface text-foreground text-[14.5px] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";

/** Lista editable de filas iguales (formación, certificaciones, experiencia). */
export default function RepeatableRows<R extends { key: number }>({
    rows,
    fields,
    itemLabel,
    addLabel,
    max,
    errors,
    errorPrefix,
    onAdd,
    onRemove,
    onChange,
}: RepeatableRowsProps<R>) {
    return (
        <div className="space-y-3">
            {rows.map((row, index) => {
                const error = errors[`${errorPrefix}-${row.key}`];
                return (
                    <div
                        key={row.key}
                        className={`p-3 sm:p-4 rounded-2xl border ${error ? "border-red-400 dark:border-red-700" : "border-border"}`}
                    >
                        <div className="flex items-center justify-between gap-2 mb-2">
                            <p className="text-[13px] font-semibold text-muted">
                                {itemLabel} {index + 1}
                            </p>
                            <button
                                type="button"
                                onClick={() => onRemove(row.key)}
                                aria-label={`Quitar ${itemLabel.toLowerCase()} ${index + 1}`}
                                className="w-8 h-8 rounded-lg flex items-center justify-center text-muted hover:text-red-600 cursor-pointer"
                            >
                                <Trash2 aria-hidden="true" className="w-4 h-4" />
                            </button>
                        </div>
                        <div className="grid gap-3 sm:grid-cols-12">
                            {fields.map((field) => {
                                const value = (row as unknown as Record<string, string>)[field.name];
                                const label = `${field.label} (${itemLabel.toLowerCase()} ${index + 1})`;
                                const span = SPANS[field.span ?? 6];
                                return (
                                    <label key={field.name} className={`block ${span}`}>
                                        <span className="block text-[13px] font-medium text-foreground mb-1">{field.label}</span>
                                        {field.type === "textarea" ? (
                                            <textarea
                                                aria-label={label}
                                                value={value}
                                                onChange={(event) => onChange(row.key, field.name, event.target.value)}
                                                rows={2}
                                                maxLength={1000}
                                                placeholder={field.placeholder}
                                                className={`${INPUT} h-auto py-2`}
                                            />
                                        ) : (
                                            <input
                                                aria-label={label}
                                                value={value}
                                                onChange={(event) => onChange(row.key, field.name, event.target.value)}
                                                type={field.type === "url" ? "url" : "text"}
                                                inputMode={field.type === "year" ? "numeric" : field.type === "url" ? "url" : undefined}
                                                maxLength={field.type === "year" ? 4 : field.type === "url" ? 500 : 150}
                                                placeholder={field.placeholder}
                                                className={INPUT}
                                            />
                                        )}
                                    </label>
                                );
                            })}
                        </div>
                        {error && <p className="mt-2 text-[13px] text-red-600 dark:text-red-400">{error}</p>}
                    </div>
                );
            })}
            {rows.length < max && (
                <Button variant="secondary" size="sm" onClick={onAdd}>
                    <Plus aria-hidden="true" className="w-4 h-4" /> {addLabel}
                </Button>
            )}
        </div>
    );
}
