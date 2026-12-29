"use client";

import { useState, type FormEvent } from "react";
import { UserPlus, UserRound, X } from "lucide-react";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import type { CourseDetail } from "@/interfaces/course.interface";
import { addCoTeacher, removeCoTeacher } from "@/lib/services/courses.service";
import { validateEmail } from "@/lib/validation/auth";

type Run = (action: () => Promise<CourseDetail>, successMessage?: string) => Promise<boolean>;

/** Propietario y co-docentes. Solo el propietario (o un administrador) los gestiona. */
export default function CourseCoTeachers({ course, busy, run }: { course: CourseDetail; busy: boolean; run: Run }) {
    const [email, setEmail] = useState("");
    const [error, setError] = useState<string | undefined>();
    const canManage = course.mi_rol !== "co_docente";

    async function handleSubmit(event: FormEvent<HTMLFormElement>) {
        event.preventDefault();
        const emailError = validateEmail(email);
        setError(emailError);
        if (emailError) return;
        const ok = await run(() => addCoTeacher(course.id, email.trim()), "Co-docente agregado. Le avisamos por correo.");
        if (ok) setEmail("");
    }

    return (
        <div className="space-y-6">
            <ul className="divide-y divide-border rounded-2xl border border-border bg-surface shadow-card">
                <li className="p-4 flex items-center gap-3">
                    <UserRound aria-hidden="true" className="w-5 h-5 text-primary shrink-0" />
                    <div className="min-w-0 flex-1">
                        <p className="text-[15px] font-medium text-foreground truncate">{course.propietario.nombre_completo}</p>
                        <p className="text-[13px] text-muted truncate">{course.propietario.correo}</p>
                    </div>
                    <span className="text-[12.5px] font-semibold text-primary shrink-0">Propietario</span>
                </li>
                {course.co_docentes.map(({ usuario }) => (
                    <li key={usuario.id} className="p-4 flex items-center gap-3">
                        <UserRound aria-hidden="true" className="w-5 h-5 text-muted shrink-0" />
                        <div className="min-w-0 flex-1">
                            <p className="text-[15px] font-medium text-foreground truncate">{usuario.nombre_completo}</p>
                            <p className="text-[13px] text-muted truncate">{usuario.correo}</p>
                        </div>
                        {canManage && (
                            <button
                                type="button"
                                disabled={busy}
                                onClick={() => run(() => removeCoTeacher(course.id, usuario.id), "Co-docente quitado.")}
                                aria-label={`Quitar a ${usuario.nombre_completo}`}
                                title="Quitar"
                                className="w-9 h-9 shrink-0 rounded-xl flex items-center justify-center text-muted hover:text-red-600 hover:bg-surface-muted cursor-pointer disabled:opacity-40"
                            >
                                <X aria-hidden="true" className="w-4 h-4" />
                            </button>
                        )}
                    </li>
                ))}
            </ul>

            {canManage ? (
                <form noValidate onSubmit={handleSubmit} className="p-4 sm:p-5 rounded-2xl border border-dashed border-border space-y-3">
                    <p className="text-[14px] text-muted">
                        Los co-docentes pueden editar módulos, lecciones y datos del curso. Deben tener rol docente.
                    </p>
                    <div className="flex flex-col sm:flex-row sm:items-start gap-3">
                        <FormField
                            label="Correo del co-docente"
                            type="email"
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                setError(undefined);
                            }}
                            error={error}
                            className="flex-1"
                        />
                        <Button type="submit" loading={busy} className="sm:mt-[26px]">
                            <UserPlus aria-hidden="true" className="w-4 h-4" /> Agregar
                        </Button>
                    </div>
                </form>
            ) : (
                <p className="text-[14px] text-muted">Solo el propietario del curso puede agregar o quitar co-docentes.</p>
            )}
        </div>
    );
}
