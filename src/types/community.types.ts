export type MessageKind = "comentario" | "pregunta" | "respuesta";
/** Lo que se publica directamente en una lección. */
export type RootMessageKind = Exclude<MessageKind, "respuesta">;
