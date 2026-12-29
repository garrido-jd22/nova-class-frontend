import Logo from "@/components/ui/logo";
import ThemeToggle from "@/components/ui/theme-toggle";

/** Páginas de autenticación: tarjeta centrada, sin el header de la landing. */
export default function AuthLayout({ children }: LayoutProps<"/">) {
    return (
        <div className="min-h-screen flex flex-col bg-[radial-gradient(60%_40%_at_50%_0%,var(--primary-soft),transparent)]">
            <header className="max-w-[1220px] w-full mx-auto px-4 sm:px-6 py-5 flex items-center justify-between">
                <Logo />
                <ThemeToggle />
            </header>
            <main className="flex-1 flex items-start sm:items-center justify-center px-4 pt-6 pb-16">{children}</main>
        </div>
    );
}
