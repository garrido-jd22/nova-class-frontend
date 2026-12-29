import Image from "next/image";

/** Portada del curso: la imagen que subió el docente o, si no hay, una generada con las iniciales del título. */
const PALETTES = [
    "from-blue-600 to-sky-400",
    "from-indigo-600 to-blue-400",
    "from-slate-700 to-blue-500",
    "from-sky-700 to-cyan-400",
    "from-blue-800 to-indigo-400",
];

function paletteFor(seed: string) {
    let hash = 0;
    for (const char of seed) hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
    return PALETTES[hash % PALETTES.length];
}

const STOPWORDS = new Set(["el", "la", "los", "las", "de", "del", "en", "y", "para", "con", "un", "una", "por", "al"]);

function initialsOf(title: string) {
    return title
        .split(/\s+/)
        .filter((word) => word && !STOPWORDS.has(word.toLowerCase()))
        .slice(0, 2)
        .map((word) => word[0]?.toUpperCase())
        .join("");
}

interface CourseCoverProps {
    title: string;
    imageUrl?: string | null;
    className?: string;
    /** Tamaños para el navegador; por defecto, el de una tarjeta. */
    sizes?: string;
    priority?: boolean;
}

export default function CourseCover({ title, imageUrl, className = "", sizes = "(min-width: 1024px) 400px, 100vw", priority }: CourseCoverProps) {
    if (imageUrl) {
        return (
            <div aria-hidden="true" className={`relative overflow-hidden bg-surface-muted ${className}`}>
                <Image src={imageUrl} alt="" fill unoptimized priority={priority} sizes={sizes} className="object-cover" />
            </div>
        );
    }

    const initials = initialsOf(title);

    return (
        <div
            aria-hidden="true"
            className={`relative overflow-hidden bg-gradient-to-br ${paletteFor(title)} flex items-center justify-center ${className}`}
        >
            <div className="absolute -right-6 -top-8 w-28 h-28 rounded-full bg-white/15" />
            <div className="absolute -left-4 -bottom-10 w-24 h-24 rounded-full bg-white/10" />
            <span className="relative text-3xl font-semibold tracking-tight text-white/95">{initials || "NC"}</span>
        </div>
    );
}
