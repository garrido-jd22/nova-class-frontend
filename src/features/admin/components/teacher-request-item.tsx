"use client";

import { useState } from "react";
import Link from "next/link";
import { UserRound } from "lucide-react";
import Avatar from "@/components/ui/avatar";
import Button from "@/components/ui/button";
import ButtonLink from "@/components/ui/button-link";
import { ROUTES } from "@/config/routes";
import { REQUEST_STATUS_LABELS, REQUEST_STATUS_STYLES } from "@/config/teacher-requests";
import type { AdminTeacherRequest } from "@/interfaces/teacher-request.interface";
import { formatDate } from "@/lib/format";

interface TeacherRequestItemProps {
    request: AdminTeacherRequest;
    saving: boolean;
    onResolve: (id: string, approve: boolean, comment: string) => void;
}

/** Una solicitud: quién la pide, su motivo y, si está pendiente, las acciones. */
export default function TeacherRequestItem({ request, saving, onResolve }: TeacherRequestItemProps) {
    const [comment, setComment] = useState("");
    const pending = request.estado === "pendiente";
    const profileHref = `${ROUTES.publicProfile(request.usuario.id)}?desde=solicitudes`;

    return (
        <article className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border space-y-4">
            <header className="flex flex-col sm:flex-row sm:items-start sm:justify-between gap-2">
                <div className="min-w-0 flex items-start gap-3">
                    <Avatar name={request.usuario.nombre_completo} src={request.usuario.foto_url} />
                    <div className="min-w-0">
                        <h3 className="text-[16px] font-semibold text-foreground">
                            <Link href={profileHref} className="hover:text-primary">
                                {request.usuario.nombre_completo}
                            </Link>
                        </h3>
                        <p className="text-[14px] text-muted break-all">{request.usuario.correo}</p>
                    </div>
                </div>
                <div className="flex items-center gap-2 text-[13px] text-muted">
                    <span>{formatDate(request.fecha_creacion)}</span>
                    <span className={`px-2.5 py-0.5 rounded-full font-semibold ${REQUEST_STATUS_STYLES[request.estado]}`}>
                        {REQUEST_STATUS_LABELS[request.estado]}
                    </span>
                </div>
            </header>

            <p className="text-[15px] leading-relaxed text-foreground whitespace-pre-line">{request.motivo}</p>

            <ButtonLink href={profileHref} variant="secondary" size="sm">
                <UserRound aria-hidden="true" className="w-4 h-4" /> Ver perfil completo
            </ButtonLink>

            {request.respuesta && (
                <p className="text-[14px] text-muted">
                    <span className="font-medium text-foreground">Comentario: </span>
                    {request.respuesta}
                </p>
            )}

            {pending && (
                <div className="space-y-3 pt-1">
                    <label className="block">
                        <span className="block text-[14px] font-medium text-foreground mb-1.5">
                            Comentario para la persona (opcional)
                        </span>
                        <input
                            value={comment}
                            onChange={(event) => setComment(event.target.value)}
                            maxLength={500}
                            className="w-full h-11 px-4 rounded-xl bg-surface text-foreground text-[15px] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
                        />
                    </label>
                    <div className="flex flex-col-reverse sm:flex-row gap-3 sm:justify-end">
                        <Button variant="danger" disabled={saving} onClick={() => onResolve(request.id, false, comment)}>
                            Rechazar
                        </Button>
                        <Button loading={saving} onClick={() => onResolve(request.id, true, comment)}>
                            Aprobar como docente
                        </Button>
                    </div>
                </div>
            )}
        </article>
    );
}
