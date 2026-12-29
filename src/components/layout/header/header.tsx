import Link from "next/link";
import ButtonLink from "@/components/ui/button-link";
import Logo from "@/components/ui/logo";
import ThemeToggle from "@/components/ui/theme-toggle";
import { NAV_ITEMS } from "@/config/navigation";
import { ROUTES } from "@/config/routes";
import MobileMenu from "./mobile-menu";

/** Header flotante. Es Server Component: solo el tema y el menú mobile son cliente. */
export default function Header() {
    return (
        <header className="fixed top-0 inset-x-0 z-50 w-full pt-4 px-4 sm:px-6">
            <div className="max-w-[1220px] mx-auto relative rounded-full pl-4 pr-2.5 sm:pl-6 sm:pr-3 py-2.5 flex items-center justify-between gap-3 bg-surface/80 border border-border backdrop-blur-md shadow-[0_8px_30px_rgb(15,23,42,0.06)] transition-colors duration-300 motion-safe:animate-fade-down">
                <Logo />

                <nav aria-label="Navegación principal" className="hidden lg:flex items-center gap-8">
                    {NAV_ITEMS.map((item) => (
                        <Link
                            key={item.href}
                            href={item.href}
                            className="text-[15px] font-medium text-muted hover:text-primary transition-colors"
                        >
                            {item.label}
                        </Link>
                    ))}
                </nav>

                <div className="flex items-center gap-2 sm:gap-3 shrink-0">
                    <ThemeToggle />
                    <ButtonLink href={ROUTES.login} variant="ghost" size="sm" className="hidden sm:inline-flex">
                        Iniciar sesión
                    </ButtonLink>
                    <ButtonLink href={ROUTES.register} size="sm" className="hidden sm:inline-flex">
                        Crear cuenta
                    </ButtonLink>
                    <MobileMenu />
                </div>
            </div>
        </header>
    );
}
