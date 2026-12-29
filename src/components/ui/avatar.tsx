import Image from "next/image";

const SIZES = {
    sm: "w-9 h-9 text-[13px]",
    md: "w-12 h-12 text-[16px]",
    lg: "w-24 h-24 sm:w-32 sm:h-32 text-3xl",
} as const;

interface AvatarProps {
    name: string;
    src?: string | null;
    size?: keyof typeof SIZES;
    className?: string;
}

function initials(name: string): string {
    const parts = name.trim().split(/\s+/).filter(Boolean);
    return ((parts[0]?.[0] ?? "") + (parts.length > 1 ? parts[parts.length - 1][0] : "")).toUpperCase() || "?";
}

/** Foto de perfil o, si no hay, las iniciales sobre el color de la marca. */
export default function Avatar({ name, src, size = "sm", className = "" }: AvatarProps) {
    return (
        <span
            className={`relative inline-flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-primary-soft text-primary-soft-foreground font-semibold select-none ${SIZES[size]} ${className}`}
        >
            {src ? (
                // Las imágenes ya llegan recortadas y en WebP desde el backend.
                <Image src={src} alt="" fill unoptimized sizes="128px" className="object-cover" />
            ) : (
                <span aria-hidden="true">{initials(name)}</span>
            )}
        </span>
    );
}
