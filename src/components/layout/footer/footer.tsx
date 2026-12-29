import Link from "next/link";
import Logo from "@/components/ui/logo";
import { NAV_ITEMS } from "@/config/navigation";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";

const ACCOUNT_LINKS = [
    { label: "Iniciar sesión", href: ROUTES.login },
    { label: "Crear cuenta", href: ROUTES.register },
] as const;

/** Año del copyright: se calcula en el build y queda en caché (Cache Components). */
async function CopyrightYear() {
    "use cache";
    return <>{new Date().getFullYear()}</>;
}

export default function Footer() {
    return (
        <footer className="border-t border-border bg-surface">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6 py-12 grid gap-10 md:grid-cols-[2fr_1fr_1fr]">
                <div className="max-w-sm">
                    <Logo />
                    <p className="mt-4 text-[14.5px] leading-relaxed text-muted">{SITE.tagline}.</p>
                </div>

                <nav aria-label="Secciones">
                    <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground mb-4">
                        Plataforma
                    </h2>
                    <ul className="space-y-2.5">
                        {NAV_ITEMS.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className="text-[14.5px] text-muted hover:text-primary transition-colors">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>

                <nav aria-label="Cuenta">
                    <h2 className="text-[13px] font-semibold uppercase tracking-[0.12em] text-foreground mb-4">Cuenta</h2>
                    <ul className="space-y-2.5">
                        {ACCOUNT_LINKS.map((item) => (
                            <li key={item.href}>
                                <Link href={item.href} className="text-[14.5px] text-muted hover:text-primary transition-colors">
                                    {item.label}
                                </Link>
                            </li>
                        ))}
                    </ul>
                </nav>
            </div>

            <div className="border-t border-border">
                <p className="max-w-[1220px] mx-auto px-4 sm:px-6 py-5 text-[13px] text-muted">
                    © <CopyrightYear /> {SITE.name}. Todos los derechos reservados.
                </p>
            </div>
        </footer>
    );
}
