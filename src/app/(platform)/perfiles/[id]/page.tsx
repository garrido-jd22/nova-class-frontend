import type { Metadata } from "next";
import { Suspense } from "react";
import PublicProfileView from "@/features/profile/components/public-profile-view";
import type { PublicProfile as PublicProfileData } from "@/interfaces/profile.interface";
import { serverGet } from "@/lib/server/api";
import { ROUTES } from "@/config/routes";
import { requireUser } from "@/lib/server/session";

export const metadata: Metadata = { title: "Perfil" };

/** Valor de `?desde=` con el que la bandeja de solicitudes abre un perfil. */
const FROM_REQUESTS = "solicitudes";

async function PublicProfile({ params, searchParams }: PageProps<"/perfiles/[id]">) {
    const [{ id }, { desde }] = await Promise.all([params, searchParams]);
    // La sesión y el perfil no dependen uno del otro: se piden a la vez.
    const [viewer, result] = await Promise.all([
        requireUser(),
        serverGet<PublicProfileData>(`/perfiles/${encodeURIComponent(id)}`, "No fue posible cargar el perfil."),
    ]);
    const back =
        desde === FROM_REQUESTS && viewer.rol === "administrador"
            ? { href: ROUTES.adminRequests, label: "Volver a las solicitudes" }
            : undefined;
    return <PublicProfileView result={result} viewerId={viewer.id} back={back} />;
}

export default function PublicProfilePage(props: PageProps<"/perfiles/[id]">) {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <PublicProfile {...props} />
        </Suspense>
    );
}
