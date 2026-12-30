"use client";

import { useEffect, useRef, useState } from "react";
import { LoaderCircle } from "lucide-react";
import Alert from "@/components/ui/alert";

/**
 * Visor con pdf.js para los navegadores que no muestran PDF por sí mismos (sobre todo
 * celulares Android). pdf.js se descarga solo aquí, y cada página se dibuja cuando se
 * acerca a la vista, así un PDF largo abre rápido.
 */
export default function PdfCanvasViewer({ url, title }: { url: string; title: string }) {
    const pagesRef = useRef<HTMLDivElement>(null);
    const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");

    useEffect(() => {
        const root = pagesRef.current;
        if (!root) return;
        let cancelled = false;
        let observer: IntersectionObserver | null = null;
        let destroy: (() => Promise<void>) | null = null;

        (async () => {
            const pdfjs = await import("pdfjs-dist");
            pdfjs.GlobalWorkerOptions.workerPort ??= new Worker(
                new URL("pdfjs-dist/build/pdf.worker.min.mjs", import.meta.url),
                { type: "module" }
            );
            const task = pdfjs.getDocument({ url });
            destroy = () => task.destroy();
            const pdf = await task.promise;
            if (cancelled) return;

            const firstPage = await pdf.getPage(1);
            const base = firstPage.getViewport({ scale: 1 });
            const draw = async (number: number, canvas: HTMLCanvasElement) => {
                const page = await pdf.getPage(number);
                const natural = page.getViewport({ scale: 1 });
                const scale = (root.clientWidth / natural.width) * Math.min(window.devicePixelRatio || 1, 2);
                const viewport = page.getViewport({ scale });
                canvas.width = Math.floor(viewport.width);
                canvas.height = Math.floor(viewport.height);
                canvas.style.aspectRatio = `${natural.width} / ${natural.height}`;
                await page.render({ canvas, viewport }).promise;
            };

            observer = new IntersectionObserver(
                (entries) => {
                    for (const entry of entries) {
                        if (!entry.isIntersecting) continue;
                        const canvas = entry.target as HTMLCanvasElement;
                        observer?.unobserve(canvas);
                        void draw(Number(canvas.dataset.page), canvas);
                    }
                },
                { rootMargin: "800px 0px" }
            );

            const canvases = Array.from({ length: pdf.numPages }, (_, index) => {
                const canvas = document.createElement("canvas");
                canvas.dataset.page = String(index + 1);
                canvas.setAttribute("role", "img");
                canvas.setAttribute("aria-label", `${title}, página ${index + 1} de ${pdf.numPages}`);
                canvas.className = "block w-full h-auto bg-white rounded-lg shadow-sm";
                canvas.style.aspectRatio = `${base.width} / ${base.height}`;
                return canvas;
            });
            root.replaceChildren(...canvases);
            for (const canvas of canvases) observer.observe(canvas);
            setStatus("ready");
        })().catch(() => {
            if (!cancelled) setStatus("error");
        });

        return () => {
            cancelled = true;
            observer?.disconnect();
            void destroy?.();
        };
    }, [url, title]);

    return (
        <div className="h-full overflow-y-auto bg-surface-muted p-3 sm:p-4">
            {status === "loading" && (
                <p className="py-16 flex items-center justify-center gap-2 text-[14.5px] text-muted">
                    <LoaderCircle aria-hidden="true" className="w-5 h-5 animate-spin" /> Abriendo el PDF…
                </p>
            )}
            {status === "error" && <Alert message="No fue posible mostrar este PDF." />}
            <div ref={pagesRef} className="mx-auto max-w-3xl space-y-3" />
        </div>
    );
}
