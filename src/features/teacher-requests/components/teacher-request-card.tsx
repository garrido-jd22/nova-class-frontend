"use client";

import { Clock3, GraduationCap, XCircle } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormTextarea from "@/components/ui/form-textarea";
import { MIN_REASON_LENGTH, useTeacherRequest } from "@/hooks/use-teacher-request";

/** Tarjeta del estudiante para pedir el rol docente y ver en qué va su solicitud. */
export default function TeacherRequestCard() {
    const { request, loading, formOpen, reason, reasonError, error, submitting, setFormOpen, changeReason, handleSubmit } =
        useTeacherRequest();

    if (loading) return <div className="h-40 rounded-3xl bg-surface-muted animate-pulse" />;

    const pending = request?.estado === "pendiente";
    const rejected = request?.estado === "rechazada";

    return (
        <section className="p-6 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
            <div className="flex items-start gap-4">
                <span className="hidden sm:flex w-12 h-12 shrink-0 rounded-2xl bg-primary-soft text-primary items-center justify-center">
                    <GraduationCap aria-hidden="true" className="w-6 h-6" strokeWidth={1.8} />
                </span>
                <div className="min-w-0 flex-1 space-y-4">
                    <div>
                        <h2 className="text-xl font-semibold text-foreground">¿Quieres enseñar en NovaClass?</h2>
                        <p className="mt-1 text-[15px] text-muted">
                            Pide el rol de docente. Un administrador revisará tu solicitud y te avisaremos por correo.
                        </p>
                    </div>

                    {error && <Alert message={error} />}

                    {pending && (
                        <div className="flex items-start gap-2.5 p-3.5 rounded-xl bg-primary-soft text-primary-soft-foreground text-[14px]">
                            <Clock3 aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0" />
                            <p>Tu solicitud está en revisión. Te escribiremos cuando el administrador responda.</p>
                        </div>
                    )}

                    {rejected && !formOpen && (
                        <div className="flex items-start gap-2.5 p-3.5 rounded-xl border border-border text-[14px] text-foreground">
                            <XCircle aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-muted" />
                            <p>
                                Tu última solicitud no fue aprobada.
                                {request?.respuesta && <span className="block mt-1 text-muted">“{request.respuesta}”</span>}
                            </p>
                        </div>
                    )}

                    {!pending && !formOpen && (
                        <Button onClick={() => setFormOpen(true)}>
                            {rejected ? "Enviar una nueva solicitud" : "Solicitar ser docente"}
                        </Button>
                    )}

                    {formOpen && (
                        <form noValidate onSubmit={handleSubmit} className="space-y-4">
                            <FormTextarea
                                label="¿Por qué quieres ser docente?"
                                value={reason}
                                onChange={(event) => changeReason(event.target.value)}
                                error={reasonError}
                                hint={`Cuéntanos tu formación, experiencia o el curso que quieres crear. Mínimo ${MIN_REASON_LENGTH} caracteres.`}
                                maxLength={1000}
                                rows={4}
                            />
                            <div className="flex flex-col-reverse sm:flex-row gap-3">
                                <Button variant="secondary" onClick={() => setFormOpen(false)} disabled={submitting}>
                                    Cancelar
                                </Button>
                                <Button type="submit" loading={submitting}>
                                    Enviar solicitud
                                </Button>
                            </div>
                        </form>
                    )}
                </div>
            </div>
        </section>
    );
}
