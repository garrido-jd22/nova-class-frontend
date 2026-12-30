"use client";

import { useRef, useSyncExternalStore } from "react";
import { LoaderCircle, Maximize2, X } from "lucide-react";
import Alert from "@/components/ui/alert";
import { useSignedFileUrl } from "@/hooks/use-signed-file-url";
import type { LessonFile } from "@/interfaces/course.interface";
import PdfCanvasViewer from "./pdf-canvas-viewer";

const noop = () => () => {};
/** Los navegadores de escritorio traen su visor de PDF; varios celulares no. */
const hasNativeViewer = () => navigator.pdfViewerEnabled !== false;

/** Vista previa de un PDF dentro de la lección, sin salir de NovaClass. */
export default function PdfViewer({ file, onClose }: { file: LessonFile; onClose: () => void }) {
    const { url, error } = useSignedFileUrl(file.id, true);
    const native = useSyncExternalStore(noop, hasNativeViewer, () => true);
    const frame = useRef<HTMLDivElement>(null);

    return (
        <div ref={frame} className="mt-3 overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex items-center gap-2 px-3 py-2 border-b border-border">
                <p className="min-w-0 flex-1 truncate text-[14px] font-medium text-foreground">{file.titulo}</p>
                <button
                    type="button"
                    onClick={() => void frame.current?.requestFullscreen?.()}
                    className="h-9 px-3 rounded-xl inline-flex items-center gap-1.5 text-[13.5px] text-muted hover:text-foreground hover:bg-surface-muted cursor-pointer"
                >
                    <Maximize2 aria-hidden="true" className="w-4 h-4" />
                    <span className="hidden sm:inline">Pantalla completa</span>
                </button>
                <button
                    type="button"
                    onClick={onClose}
                    aria-label="Cerrar vista previa"
                    className="w-9 h-9 rounded-xl inline-flex items-center justify-center text-muted hover:text-foreground hover:bg-surface-muted cursor-pointer"
                >
                    <X aria-hidden="true" className="w-4 h-4" />
                </button>
            </div>
            <div className="h-[75vh] min-h-[420px] [:fullscreen_&]:h-[calc(100vh-53px)]">
                {error ? (
                    <div className="p-4">
                        <Alert message={error} />
                    </div>
                ) : !url ? (
                    <p className="h-full flex items-center justify-center gap-2 text-[14.5px] text-muted">
                        <LoaderCircle aria-hidden="true" className="w-5 h-5 animate-spin" /> Abriendo el PDF…
                    </p>
                ) : native ? (
                    <iframe src={`${url}#view=FitH`} title={file.titulo} className="w-full h-full bg-surface-muted" />
                ) : (
                    <PdfCanvasViewer key={url} url={url} title={file.titulo} />
                )}
            </div>
        </div>
    );
}
