"use client";

import { useState } from "react";
import type { LessonMessage } from "@/interfaces/community.interface";
import MessageComposer from "./message-composer";
import MessageItem, { type MessageActions } from "./message-item";

/** Mensaje raíz con sus respuestas en un solo nivel y el formulario para responder. */
export default function MessageThread({ message, actions }: { message: LessonMessage; actions: MessageActions }) {
    const [replying, setReplying] = useState(false);

    return (
        <li className="py-5 first:pt-0 last:pb-0">
            <MessageItem message={message} rootId={message.id} actions={actions} onReply={() => setReplying(true)} />
            {(message.respuestas.length > 0 || replying) && (
                <div className="mt-4 ml-5 sm:ml-12 pl-4 border-l-2 border-border space-y-4">
                    {message.respuestas.map((reply) => (
                        <MessageItem key={reply.id} message={reply} rootId={message.id} actions={actions} />
                    ))}
                    {replying && (
                        <MessageComposer
                            label={`Responder a ${message.autor.nombre_completo}`}
                            placeholder="Escribe tu respuesta…"
                            submitLabel="Responder"
                            autoFocus
                            onCancel={() => setReplying(false)}
                            onSubmit={async (text) => {
                                const ok = await actions.reply(message.id, text);
                                if (ok) setReplying(false);
                                return ok;
                            }}
                        />
                    )}
                </div>
            )}
        </li>
    );
}
