"use client";

import { useState } from "react";
import { Eye, EyeOff, FileText } from "lucide-react";
import type { LessonFile } from "@/interfaces/course.interface";
import { formatFileSize } from "@/lib/format";
import LessonVideo from "./lesson-video";
import PdfViewer from "./pdf-viewer";

/** Videos subidos a la lección, uno debajo del otro. */
export function LessonVideos({ files }: { files: LessonFile[] }) {
    const videos = files.filter((file) => file.tipo === "video");
    if (videos.length === 0) return null;
    return (
        <div className="space-y-5">
            {videos.map((video) => (
                <LessonVideo key={video.id} file={video} />
            ))}
        </div>
    );
}

/** Materiales en PDF: cada uno se abre aquí mismo, dentro de la lección. */
export function LessonPdfs({ files }: { files: LessonFile[] }) {
    const [open, setOpen] = useState<string | null>(null);
    const pdfs = files.filter((file) => file.tipo === "material");
    if (pdfs.length === 0) return null;

    return (
        <section className="p-5 sm:p-6 rounded-2xl bg-surface shadow-card border border-border">
            <h3 className="text-[18px] font-semibold text-foreground">Materiales de clase</h3>
            <ul className="mt-3 space-y-3">
                {pdfs.map((pdf) => {
                    const isOpen = open === pdf.id;
                    return (
                        <li key={pdf.id}>
                            <button
                                type="button"
                                onClick={() => setOpen(isOpen ? null : pdf.id)}
                                aria-expanded={isOpen}
                                className="w-full flex items-center gap-3 p-3 rounded-2xl border border-border text-left hover:border-primary transition-colors cursor-pointer"
                            >
                                <span className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                                    <FileText aria-hidden="true" className="w-5 h-5" />
                                </span>
                                <span className="min-w-0 flex-1">
                                    <span className="block text-[15.5px] font-medium text-foreground truncate">{pdf.titulo}</span>
                                    <span className="block text-[13px] text-muted">PDF · {formatFileSize(pdf.tamano_bytes)}</span>
                                </span>
                                <span className="inline-flex items-center gap-1.5 text-[14px] font-medium text-primary">
                                    {isOpen ? (
                                        <EyeOff aria-hidden="true" className="w-4 h-4" />
                                    ) : (
                                        <Eye aria-hidden="true" className="w-4 h-4" />
                                    )}
                                    {isOpen ? "Ocultar" : "Ver"}
                                </span>
                            </button>
                            {isOpen && <PdfViewer file={pdf} onClose={() => setOpen(null)} />}
                        </li>
                    );
                })}
            </ul>
        </section>
    );
}
