"use client";

/** Inserta un script inline que solo se ejecuta en la carga inicial (no al hidratar). */
export default function InlineScript({ html }: { html: string }) {
    return (
        <script
            type={typeof window === "undefined" ? "text/javascript" : "text/plain"}
            suppressHydrationWarning
            dangerouslySetInnerHTML={{ __html: html }}
        />
    );
}
