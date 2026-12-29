import { Compass } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import { ROUTES } from "@/config/routes";

export default function NotFound() {
    return (
        <main className="min-h-screen flex items-center justify-center px-6">
            <div className="max-w-md text-center">
                <span className="mx-auto w-14 h-14 rounded-2xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                    <Compass aria-hidden="true" className="w-7 h-7" strokeWidth={1.8} />
                </span>
                <p className="mt-6 text-5xl font-bold text-foreground">404</p>
                <h1 className="mt-3 text-2xl font-semibold text-foreground">No encontramos esta página</h1>
                <p className="mt-2 text-muted">Puede que aún esté en construcción o que el enlace no sea correcto.</p>
                <ButtonLink href={ROUTES.home} className="mt-8">
                    Volver al inicio
                </ButtonLink>
            </div>
        </main>
    );
}
