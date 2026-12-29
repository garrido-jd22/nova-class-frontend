"use client";

import { useState } from "react";
import { MessagesSquare } from "lucide-react";
import Alert from "@/components/ui/alert";
import { useLessonDiscussion } from "@/hooks/use-lesson-discussion";
import type { RootMessageKind } from "@/types/community.types";
import MessageComposer from "./message-composer";
import MessageThread from "./message-thread";

const KINDS: { value: RootMessageKind; label: string; placeholder: string }[] = [
    { value: "comentario", label: "Comentario", placeholder: "Comparte una idea o una experiencia sobre esta lección…" },
    { value: "pregunta", label: "Pregunta", placeholder: "¿Qué no te quedó claro? Tu docente y tus compañeros pueden responderte…" },
];

/** Conversación de la lección: comentarios y preguntas con sus respuestas. */
export default function LessonDiscussion({ courseId, lessonId }: { courseId: string; lessonId: string }) {
    const discussion = useLessonDiscussion(courseId, lessonId);
    const [kind, setKind] = useState<RootMessageKind>("comentario");
    const selected = KINDS.find((item) => item.value === kind) ?? KINDS[0];
    const { conversation } = discussion;

    return (
        <section aria-labelledby={`conversacion-${lessonId}`} className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border">
            <h3 id={`conversacion-${lessonId}`} className="flex items-center gap-2 text-[16px] font-semibold text-foreground">
                <MessagesSquare aria-hidden="true" className="w-5 h-5 text-primary" />
                Conversación de la lección
                {conversation && conversation.total > 0 && <span className="text-[14px] font-normal text-muted">({conversation.total})</span>}
            </h3>

            {discussion.loadError ? (
                <div className="mt-4">
                    <Alert message={discussion.loadError} />
                </div>
            ) : (
                <>
                    <div className="mt-4">
                        <MessageComposer
                            label={kind === "pregunta" ? "Tu pregunta" : "Tu comentario"}
                            placeholder={selected.placeholder}
                            submitLabel={kind === "pregunta" ? "Preguntar" : "Comentar"}
                            onSubmit={(text) => discussion.publish(kind, text)}
                            header={
                                <div role="radiogroup" aria-label="Tipo de mensaje" className="inline-flex p-1 rounded-xl bg-surface-muted">
                                    {KINDS.map((item) => (
                                        <button
                                            key={item.value}
                                            type="button"
                                            role="radio"
                                            aria-checked={kind === item.value}
                                            onClick={() => setKind(item.value)}
                                            className={`h-8 px-3.5 rounded-lg text-[13.5px] font-medium cursor-pointer transition-colors ${
                                                kind === item.value ? "bg-surface text-foreground shadow-sm" : "text-muted hover:text-foreground"
                                            }`}
                                        >
                                            {item.label}
                                        </button>
                                    ))}
                                </div>
                            }
                        />
                    </div>

                    {discussion.loading ? (
                        <div className="mt-6 h-24 rounded-xl bg-surface-muted animate-pulse" />
                    ) : conversation && conversation.mensajes.length > 0 ? (
                        <ul className="mt-6 pt-6 border-t border-border divide-y divide-border">
                            {conversation.mensajes.map((message) => (
                                <MessageThread key={message.id} message={message} actions={discussion} />
                            ))}
                        </ul>
                    ) : (
                        <p className="mt-6 pt-6 border-t border-border text-[14.5px] text-muted">
                            Todavía no hay mensajes. Sé la primera persona en comentar o preguntar.
                        </p>
                    )}
                </>
            )}
        </section>
    );
}
