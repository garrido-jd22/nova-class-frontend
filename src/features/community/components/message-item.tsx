"use client";

import { useState } from "react";
import { BadgeCheck, CircleHelp, MessageSquareReply, Pencil, Star, Trash2 } from "lucide-react";
import Link from "next/link";
import Avatar from "@/components/ui/avatar";
import { ROUTES } from "@/config/routes";
import type { LessonMessage } from "@/interfaces/community.interface";
import { formatRelative } from "@/lib/format";
import MessageComposer from "./message-composer";

export interface MessageActions {
    reply: (messageId: string, text: string) => Promise<boolean>;
    edit: (messageId: string, text: string) => Promise<boolean>;
    highlight: (messageId: string, value: boolean) => Promise<boolean>;
    remove: (message: LessonMessage, rootId: string) => Promise<boolean>;
}

const ACTION = "inline-flex items-center gap-1.5 h-8 px-2.5 rounded-lg text-[13px] font-medium text-muted hover:text-primary hover:bg-surface-muted cursor-pointer disabled:opacity-60";

interface MessageItemProps {
    message: LessonMessage;
    rootId: string;
    actions: MessageActions;
    /** Para los mensajes raíz: abre el formulario de respuesta. */
    onReply?: () => void;
}

/** Un mensaje con su autor y sus acciones (responder, editar, destacar, borrar). */
export default function MessageItem({ message, rootId, actions, onReply }: MessageItemProps) {
    const [editing, setEditing] = useState(false);
    const [confirming, setConfirming] = useState(false);
    const [busy, setBusy] = useState(false);
    const { autor } = message;
    const isReply = message.tipo === "respuesta";

    const act = async (action: () => Promise<boolean>) => {
        setBusy(true);
        await action();
        setBusy(false);
    };

    const name = autor.es_docente_del_curso ? (
        <Link href={ROUTES.publicProfile(autor.id)} className="font-semibold text-foreground hover:text-primary">
            {autor.nombre_completo}
        </Link>
    ) : (
        <span className="font-semibold text-foreground">{autor.nombre_completo}</span>
    );

    return (
        <article
            aria-label={`${isReply ? "Respuesta" : message.tipo === "pregunta" ? "Pregunta" : "Comentario"} de ${autor.nombre_completo}`}
            className={`flex gap-3 ${message.destacada ? "p-3 rounded-xl bg-emerald-50 dark:bg-emerald-950/30 ring-1 ring-emerald-200 dark:ring-emerald-900/60" : ""}`}
        >
            <Avatar name={autor.nombre_completo} src={autor.foto_url} className={isReply ? "!w-8 !h-8 !text-[12px]" : ""} />
            <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-[14px]">
                    {name}
                    {autor.es_docente_del_curso && (
                        <span className="inline-flex items-center gap-1 px-2 h-5 rounded-full bg-primary-soft text-primary-soft-foreground text-[11.5px] font-semibold">
                            <BadgeCheck aria-hidden="true" className="w-3 h-3" /> Docente
                        </span>
                    )}
                    {message.tipo === "pregunta" && (
                        <span
                            className={`inline-flex items-center gap-1 px-2 h-5 rounded-full text-[11.5px] font-semibold ${
                                message.resuelta
                                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300"
                                    : "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300"
                            }`}
                        >
                            <CircleHelp aria-hidden="true" className="w-3 h-3" /> {message.resuelta ? "Resuelta" : "Pregunta"}
                        </span>
                    )}
                    <span className="text-[12.5px] text-muted">
                        <time dateTime={message.creado_en}>{formatRelative(message.creado_en)}</time>
                        {message.editado_en && " · editado"}
                    </span>
                </div>
                {message.destacada && (
                    <p className="mt-1 inline-flex items-center gap-1 text-[12.5px] font-semibold text-emerald-700 dark:text-emerald-400">
                        <Star aria-hidden="true" className="w-3.5 h-3.5 fill-current" /> Respuesta destacada
                    </p>
                )}

                {editing ? (
                    <div className="mt-2">
                        <MessageComposer
                            label="Editar mensaje"
                            submitLabel="Guardar"
                            initialText={message.contenido}
                            autoFocus
                            onCancel={() => setEditing(false)}
                            onSubmit={async (text) => {
                                const ok = await actions.edit(message.id, text);
                                if (ok) setEditing(false);
                                return ok;
                            }}
                        />
                    </div>
                ) : (
                    <p className="mt-1 text-[15px] leading-relaxed text-foreground whitespace-pre-line break-words">{message.contenido}</p>
                )}

                {!editing && (
                    <div className="mt-1.5 -ml-2.5 flex flex-wrap items-center gap-1">
                        {onReply && (
                            <button type="button" className={ACTION} onClick={onReply}>
                                <MessageSquareReply aria-hidden="true" className="w-3.5 h-3.5" /> Responder
                            </button>
                        )}
                        {message.puede_destacar && (
                            <button
                                type="button"
                                className={ACTION}
                                disabled={busy}
                                aria-pressed={message.destacada}
                                onClick={() => act(() => actions.highlight(message.id, !message.destacada))}
                            >
                                <Star aria-hidden="true" className="w-3.5 h-3.5" />
                                {message.destacada ? "Quitar destacado" : "Destacar respuesta"}
                            </button>
                        )}
                        {message.puede_editar && (
                            <button type="button" className={ACTION} onClick={() => setEditing(true)}>
                                <Pencil aria-hidden="true" className="w-3.5 h-3.5" /> Editar
                            </button>
                        )}
                        {message.puede_borrar &&
                            (confirming ? (
                                <span role="group" aria-label="Confirmar borrado" className="inline-flex items-center gap-1">
                                    <span className="px-1 text-[13px] text-muted">
                                        {isReply || message.respuestas.length === 0 ? "¿Borrar?" : "¿Borrar con sus respuestas?"}
                                    </span>
                                    <button
                                        type="button"
                                        className={`${ACTION} !text-red-600 dark:!text-red-400`}
                                        disabled={busy}
                                        onClick={() => act(() => actions.remove(message, rootId))}
                                    >
                                        Sí, borrar
                                    </button>
                                    <button type="button" className={ACTION} onClick={() => setConfirming(false)}>
                                        No
                                    </button>
                                </span>
                            ) : (
                                <button type="button" className={ACTION} onClick={() => setConfirming(true)}>
                                    <Trash2 aria-hidden="true" className="w-3.5 h-3.5" /> Borrar
                                </button>
                            ))}
                    </div>
                )}
            </div>
        </article>
    );
}
