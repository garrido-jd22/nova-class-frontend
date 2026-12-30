"use client";

import { useRef, useState } from "react";
import { LoaderCircle, Play } from "lucide-react";
import Alert from "@/components/ui/alert";
import { useSignedFileUrl } from "@/hooks/use-signed-file-url";
import type { LessonFile } from "@/interfaces/course.interface";

/**
 * Video subido a la lección, reproducido dentro de NovaClass. La URL firmada se pide al dar
 * play (no antes, para no gastar ancho de banda) y se renueva sola si vence a mitad del video.
 */
export default function LessonVideo({ file }: { file: LessonFile }) {
    const [started, setStarted] = useState(false);
    const { url, error, refresh } = useSignedFileUrl(file.id, started);
    const resumeAt = useRef(0);
    const retried = useRef(false);

    return (
        <figure className="space-y-2">
            <div className="relative aspect-video overflow-hidden rounded-2xl bg-black shadow-card">
                {!started && (
                    <button
                        type="button"
                        onClick={() => setStarted(true)}
                        className="group absolute inset-0 flex flex-col items-center justify-center gap-3 text-white cursor-pointer bg-gradient-to-br from-black via-neutral-900 to-primary/60"
                    >
                        <span className="w-16 h-16 rounded-full flex items-center justify-center bg-white/15 backdrop-blur group-hover:bg-white/25 group-hover:scale-105 transition">
                            <Play aria-hidden="true" className="w-7 h-7 translate-x-0.5" fill="currentColor" />
                        </span>
                        <span className="text-[15px] font-medium">Reproducir video</span>
                    </button>
                )}
                {started && url && (
                    <video
                        key={url}
                        src={url}
                        controls
                        autoPlay
                        playsInline
                        preload="metadata"
                        controlsList="nodownload"
                        onContextMenu={(event) => event.preventDefault()}
                        className="absolute inset-0 w-full h-full"
                        onLoadedMetadata={(event) => {
                            if (resumeAt.current) event.currentTarget.currentTime = resumeAt.current;
                        }}
                        onPlaying={() => {
                            retried.current = false;
                        }}
                        onError={(event) => {
                            // La URL firmada vence: se pide otra una vez y se sigue donde iba.
                            if (retried.current) return;
                            retried.current = true;
                            resumeAt.current = event.currentTarget.currentTime;
                            refresh();
                        }}
                    >
                        Tu navegador no puede reproducir este video.
                    </video>
                )}
                {started && !url && !error && (
                    <span className="absolute inset-0 flex items-center justify-center text-white/80">
                        <LoaderCircle aria-hidden="true" className="w-8 h-8 animate-spin" />
                        <span className="sr-only">Cargando video</span>
                    </span>
                )}
            </div>
            {error && <Alert message={error} />}
            <figcaption className="text-[15px] font-medium text-foreground">{file.titulo}</figcaption>
        </figure>
    );
}
