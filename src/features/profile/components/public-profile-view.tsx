import Link from "next/link";
import { ArrowLeft, Award, BookOpen, Briefcase, ExternalLink, GraduationCap, SearchX, UserRoundPen } from "lucide-react";
import Alert from "@/components/ui/alert";
import ButtonLink from "@/components/ui/button-link";
import EmptyState from "@/components/ui/empty-state";
import { SOCIAL_LABELS } from "@/config/profile";
import { ROLE_LABELS } from "@/config/roles";
import { ROUTES } from "@/config/routes";
import CatalogCard from "@/features/catalog/components/catalog-card";
import type { PublicProfile } from "@/interfaces/profile.interface";
import { plural } from "@/lib/format";
import type { ServerResult } from "@/lib/server/api";
import ProfileCover from "./profile-cover";

function Section({ icon: Icon, title, children }: { icon: typeof Award; title: string; children: React.ReactNode }) {
    return (
        <section className="p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border">
            <h2 className="flex items-center gap-2 text-[17px] font-semibold text-foreground">
                <Icon aria-hidden="true" className="w-5 h-5 text-primary" /> {title}
            </h2>
            <div className="mt-4">{children}</div>
        </section>
    );
}

/** Perfil público: trayectoria del docente, redes y sus cursos. Se arma en el servidor. */
interface PublicProfileViewProps {
    result: ServerResult<PublicProfile>;
    viewerId: string;
    /** Enlace para volver, cuando se llega desde otra pantalla (p. ej., las solicitudes de docente). */
    back?: { href: string; label: string };
}

export default function PublicProfileView({ result, viewerId, back }: PublicProfileViewProps) {
    const { data: profile, error } = result;

    if (error?.status === 404) {
        return <EmptyState icon={SearchX} title="Este perfil no está disponible" description="Solo los perfiles de docentes son públicos." />;
    }
    if (error || !profile) return <Alert message={error?.message ?? "No fue posible cargar el perfil."} />;

    const own = profile.id === viewerId;
    const hasTrajectory = profile.formacion.length + profile.certificaciones.length + profile.experiencia.length > 0;

    return (
        <div className="space-y-6">
            {back ? (
                <Link href={back.href} className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary">
                    <ArrowLeft aria-hidden="true" className="w-4 h-4" /> {back.label}
                </Link>
            ) : null}
            <div className="pb-14 sm:pb-18">
                <ProfileCover name={profile.nombre_completo} photoUrl={profile.foto_url} coverUrl={profile.portada_url} />
            </div>

            <section className="flex flex-col sm:flex-row sm:items-start gap-4 sm:justify-between">
                <div className="min-w-0">
                    <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">{profile.nombre_completo}</h1>
                    {profile.titular && <p className="mt-1 text-[16px] text-foreground">{profile.titular}</p>}
                    <p className="mt-1.5 text-[14px] text-muted">
                        {ROLE_LABELS[profile.rol]}
                        {profile.anios_experiencia !== null &&
                            ` · ${plural(profile.anios_experiencia, "año", "años")} de experiencia docente`}
                    </p>
                    {profile.redes.length > 0 && (
                        <ul className="mt-3 flex flex-wrap gap-2" aria-label="Redes sociales">
                            {profile.redes.map((red) => (
                                <li key={red.red}>
                                    <a
                                        href={red.url}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full border border-border text-[13.5px] font-medium text-foreground hover:border-primary hover:text-primary"
                                    >
                                        {SOCIAL_LABELS[red.red]} <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                                    </a>
                                </li>
                            ))}
                        </ul>
                    )}
                </div>
                {own && (
                    <ButtonLink href={ROUTES.profile} variant="secondary" size="sm">
                        <UserRoundPen aria-hidden="true" className="w-4 h-4" /> Editar mi perfil
                    </ButtonLink>
                )}
            </section>

            {profile.descripcion && (
                <section className="p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border">
                    <h2 className="text-[17px] font-semibold text-foreground">Sobre mí</h2>
                    <p className="mt-3 text-[15.5px] leading-relaxed text-foreground whitespace-pre-line break-words">{profile.descripcion}</p>
                </section>
            )}

            {hasTrajectory && (
                <div className="grid gap-6 lg:grid-cols-2 items-start">
                    {profile.experiencia.length > 0 && (
                        <Section icon={Briefcase} title="Experiencia docente">
                            <ol className="space-y-4 border-l-2 border-border pl-4">
                                {profile.experiencia.map((item) => (
                                    <li key={item.id}>
                                        <p className="text-[15px] font-semibold text-foreground">{item.cargo}</p>
                                        <p className="text-[14px] text-foreground">{item.institucion}</p>
                                        <p className="text-[13px] text-muted">
                                            {item.anio_inicio} – {item.anio_fin ?? "Actualidad"}
                                        </p>
                                        {item.descripcion && (
                                            <p className="mt-1 text-[14px] text-muted whitespace-pre-line">{item.descripcion}</p>
                                        )}
                                    </li>
                                ))}
                            </ol>
                        </Section>
                    )}
                    <div className="space-y-6">
                        {profile.formacion.length > 0 && (
                            <Section icon={GraduationCap} title="Formación académica">
                                <ul className="space-y-3">
                                    {profile.formacion.map((item) => (
                                        <li key={item.id}>
                                            <p className="text-[15px] font-semibold text-foreground">{item.titulo}</p>
                                            <p className="text-[14px] text-muted">
                                                {item.institucion}
                                                {item.anio ? ` · ${item.anio}` : ""}
                                            </p>
                                        </li>
                                    ))}
                                </ul>
                            </Section>
                        )}
                        {profile.certificaciones.length > 0 && (
                            <Section icon={Award} title="Certificaciones">
                                <ul className="space-y-3">
                                    {profile.certificaciones.map((item) => (
                                        <li key={item.id}>
                                            <p className="text-[15px] font-semibold text-foreground">{item.nombre}</p>
                                            <p className="text-[14px] text-muted">
                                                {item.entidad}
                                                {item.anio ? ` · ${item.anio}` : ""}
                                            </p>
                                            {item.url && (
                                                <a
                                                    href={item.url}
                                                    target="_blank"
                                                    rel="noopener noreferrer"
                                                    className="inline-flex items-center gap-1 text-[13.5px] font-medium text-primary hover:underline"
                                                >
                                                    Verificar <ExternalLink aria-hidden="true" className="w-3.5 h-3.5" />
                                                </a>
                                            )}
                                        </li>
                                    ))}
                                </ul>
                            </Section>
                        )}
                    </div>
                </div>
            )}

            {profile.cursos.length > 0 && (
                <Section icon={BookOpen} title={`Cursos de ${profile.nombres}`}>
                    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                        {profile.cursos.map((course) => (
                            <CatalogCard key={course.id} course={course} />
                        ))}
                    </div>
                </Section>
            )}

            {!hasTrajectory && !profile.descripcion && profile.cursos.length === 0 && (
                <p className="text-[15px] text-muted">
                    {own ? (
                        <>
                            Tu perfil está vacío. <Link href={ROUTES.profile} className="font-semibold text-primary hover:underline">Complétalo</Link>{" "}
                            para que tus estudiantes te conozcan.
                        </>
                    ) : (
                        profile.rol === "docente" ? "Este docente aún no ha completado su perfil." : "Esta persona aún no ha completado su perfil."
                    )}
                </p>
            )}
        </div>
    );
}
