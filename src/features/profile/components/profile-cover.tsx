import Image from "next/image";
import type { ReactNode } from "react";
import Avatar from "@/components/ui/avatar";

interface ProfileCoverProps {
    name: string;
    photoUrl: string | null;
    coverUrl: string | null;
    /** Botones sobre la portada (editor). */
    coverActions?: ReactNode;
    /** Botón sobre la foto (editor). */
    photoAction?: ReactNode;
}

/** Portada 3:1 con la foto de perfil superpuesta. Sin portada, un degradado de la marca. */
export default function ProfileCover({ name, photoUrl, coverUrl, coverActions, photoAction }: ProfileCoverProps) {
    return (
        <div className="relative">
            <div className="relative aspect-[3/1] min-h-32 w-full overflow-hidden rounded-3xl bg-gradient-to-br from-primary/80 via-primary to-slate-800">
                {coverUrl && <Image src={coverUrl} alt="" fill unoptimized priority sizes="1220px" className="object-cover" />}
                {coverActions && <div className="absolute right-3 top-3 sm:top-auto sm:bottom-3 flex flex-wrap justify-end gap-2">{coverActions}</div>}
            </div>
            <div className="absolute left-5 sm:left-8 -bottom-12 sm:-bottom-16">
                <div className="relative">
                    <Avatar name={name} src={photoUrl} size="lg" className="ring-4 ring-background" />
                    {photoAction && <div className="absolute right-0 bottom-0">{photoAction}</div>}
                </div>
            </div>
        </div>
    );
}
