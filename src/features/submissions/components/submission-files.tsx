"use client";

import { useState } from "react";
import { Download, FileText, LoaderCircle } from "lucide-react";
import type { SubmissionFile } from "@/interfaces/learning.interface";
import { formatFileSize } from "@/lib/format";
import { ApiError } from "@/lib/services/api.service";
import { downloadSubmissionFile } from "@/lib/services/submissions.service";
import { toast } from "@/lib/stores/toast.store";

/** Archivos de una entrega. Se descargan con la sesión: no tienen enlace público. */
export default function SubmissionFiles({ files }: { files: SubmissionFile[] }) {
    const [downloading, setDownloading] = useState<string | null>(null);
    if (files.length === 0) return null;

    const download = async (file: SubmissionFile) => {
        setDownloading(file.id);
        try {
            await downloadSubmissionFile(file.id, file.nombre);
        } catch (err) {
            toast.error(err instanceof ApiError ? err.message : "No fue posible descargar el archivo.");
        } finally {
            setDownloading(null);
        }
    };

    return (
        <ul className="grid gap-2 sm:grid-cols-2">
            {files.map((file) => (
                <li key={file.id}>
                    <button
                        type="button"
                        onClick={() => download(file)}
                        disabled={downloading === file.id}
                        className="w-full flex items-center gap-3 p-3 rounded-2xl bg-surface shadow-card border border-border text-left hover:border-primary transition-colors cursor-pointer disabled:opacity-70"
                    >
                        <span className="w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                            <FileText aria-hidden="true" className="w-5 h-5" />
                        </span>
                        <span className="min-w-0 flex-1">
                            <span className="block text-[14px] font-medium text-foreground truncate">{file.nombre}</span>
                            <span className="block text-[12.5px] text-muted">{formatFileSize(file.tamano_bytes)}</span>
                        </span>
                        {downloading === file.id ? (
                            <LoaderCircle aria-hidden="true" className="w-5 h-5 text-muted animate-spin" />
                        ) : (
                            <Download aria-hidden="true" className="w-5 h-5 text-muted" />
                        )}
                        <span className="sr-only">Descargar</span>
                    </button>
                </li>
            ))}
        </ul>
    );
}
