import { youtubeEmbedUrl } from "@/lib/youtube";

/** Reproductor de YouTube 16:9 que se adapta al ancho disponible. */
export default function YoutubeEmbed({ videoId, title }: { videoId: string; title: string }) {
    return (
        <div className="relative w-full aspect-video rounded-2xl overflow-hidden bg-slate-950">
            <iframe
                src={youtubeEmbedUrl(videoId)}
                title={title}
                loading="lazy"
                allow="accelerometer; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                allowFullScreen
                referrerPolicy="strict-origin-when-cross-origin"
                className="absolute inset-0 w-full h-full"
            />
        </div>
    );
}
