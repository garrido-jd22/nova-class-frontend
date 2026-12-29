import ButtonLink from "@/components/ui/button-link";
import { ROUTES } from "@/config/routes";

export default function Cta() {
    return (
        <section className="px-4 sm:px-6 pb-20">
            <div className="max-w-[1220px] mx-auto rounded-[28px] bg-primary px-6 py-14 sm:py-16 text-center">
                <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] text-primary-foreground">
                    Crea tu primer curso hoy
                </h2>
                <p className="mt-3 max-w-[560px] mx-auto text-[16.5px] text-primary-foreground/85">
                    Regístrate gratis y empieza a construir una experiencia de aprendizaje para tus estudiantes.
                </p>
                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3">
                    <ButtonLink href={ROUTES.register} size="lg" className="bg-white! text-blue-700! hover:bg-blue-50!">
                        Crear cuenta
                    </ButtonLink>
                    <ButtonLink
                        href={ROUTES.login}
                        variant="ghost"
                        size="lg"
                        className="text-primary-foreground! hover:text-primary-foreground/80!"
                    >
                        Ya tengo cuenta
                    </ButtonLink>
                </div>
            </div>
        </section>
    );
}
