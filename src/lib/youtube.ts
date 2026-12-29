/** Mismas reglas que `utils/youtube.py` del backend, para validar y previsualizar al instante. */
const ID_PATTERN = /^[A-Za-z0-9_-]{11}$/;
const YOUTUBE_HOSTS = new Set([
    "youtube.com",
    "www.youtube.com",
    "m.youtube.com",
    "music.youtube.com",
    "youtube-nocookie.com",
    "www.youtube-nocookie.com",
]);

export function getYoutubeId(value: string | null | undefined): string | null {
    if (!value?.trim()) return null;
    let url: URL;
    try {
        url = new URL(value.trim());
    } catch {
        return null;
    }
    if (url.protocol !== "http:" && url.protocol !== "https:") return null;
    const host = url.hostname.toLowerCase();
    let candidate: string | null = null;
    if (host === "youtu.be" || host === "www.youtu.be") {
        candidate = url.pathname.replace(/^\//, "").split("/")[0];
    } else if (YOUTUBE_HOSTS.has(host)) {
        if (url.pathname === "/watch") candidate = url.searchParams.get("v");
        else {
            const segments = url.pathname.split("/").filter(Boolean);
            if (segments.length >= 2 && ["embed", "shorts", "live", "v"].includes(segments[0])) candidate = segments[1];
        }
    }
    return candidate && ID_PATTERN.test(candidate) ? candidate : null;
}

/** Reproductor sin cookies de seguimiento hasta que se pulsa play. */
export const youtubeEmbedUrl = (id: string) => `https://www.youtube-nocookie.com/embed/${id}?rel=0`;
