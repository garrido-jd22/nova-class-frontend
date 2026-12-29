import Image from "next/image";
import { ArrowRight } from "lucide-react";
import ButtonLink from "@/components/ui/button-link";
import FeatureCard from "@/components/ui/feature-card";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import { HERO_FEATURES, HERO_IMAGE } from "@/lib/data/home";

const BASE_DELAY_MS = 650;
const STAGGER_MS = 90;

export default function Hero() {
    return (
        <section id="inicio" className="relative overflow-hidden">
            {/* Fondo decorativo: degradado azul suave y cuadrícula. */}
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 bg-[radial-gradient(60%_50%_at_50%_0%,var(--primary-soft),transparent)]"
            />
            <div
                aria-hidden="true"
                className="absolute inset-0 -z-10 opacity-40 dark:opacity-20 bg-[linear-gradient(to_right,var(--border)_1px,transparent_1px),linear-gradient(to_bottom,var(--border)_1px,transparent_1px)] bg-[size:48px_48px] [mask-image:radial-gradient(60%_60%_at_50%_30%,black,transparent)]"
            />

            <div className="max-w-[980px] mx-auto px-4 sm:px-6 pt-36 sm:pt-44 pb-14 text-center">
                <p className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-surface border border-border text-[13.5px] font-semibold text-primary mb-7 motion-safe:animate-fade-down">
                    {SITE.tagline}
                </p>

                <h1 className="text-4xl sm:text-6xl md:text-[64px] font-semibold tracking-[-0.03em] leading-[1.08] text-foreground mb-5 motion-safe:animate-fade-down motion-safe:[animation-delay:120ms]">
                    Enseña como cada persona <span className="text-primary">aprende mejor</span>
                </h1>

                <p className="max-w-[640px] mx-auto text-[17px] sm:text-[18px] leading-relaxed text-muted motion-safe:animate-fade-up motion-safe:[animation-delay:300ms]">
                    Crea cursos gratuitos con tus clases, videos, materiales y evaluaciones, organizados a tu manera.
                </p>

                <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 motion-safe:animate-fade-up motion-safe:[animation-delay:450ms]">
                    <ButtonLink href={ROUTES.register} size="lg">
                        Empieza gratis
                        <ArrowRight aria-hidden="true" className="w-4 h-4" strokeWidth={2} />
                    </ButtonLink>
                    <ButtonLink href="/#como-funciona" variant="secondary" size="lg">
                        Cómo funciona
                    </ButtonLink>
                </div>
            </div>

            <div className="max-w-[1100px] mx-auto px-4 sm:px-6 pb-14 motion-safe:animate-fade-up motion-safe:[animation-delay:500ms]">
                <Image
                    src={HERO_IMAGE.src}
                    alt={HERO_IMAGE.alt}
                    width={HERO_IMAGE.width}
                    height={HERO_IMAGE.height}
                    priority
                    unoptimized
                    sizes="(min-width: 1100px) 1052px, 100vw"
                    className="w-full h-auto rounded-[20px] sm:rounded-[28px] border border-border shadow-[0_24px_60px_rgb(15,23,42,0.12)] dark:opacity-95"
                />
            </div>

            <ul className="max-w-[1220px] mx-auto px-4 sm:px-6 pb-20 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {HERO_FEATURES.map((feature, index) => (
                    <FeatureCard
                        key={feature.id}
                        feature={feature}
                        style={{ animationDelay: `${BASE_DELAY_MS + index * STAGGER_MS}ms` }}
                    />
                ))}
            </ul>
        </section>
    );
}
