import Image from "next/image";
import { Check } from "lucide-react";
import SectionHeading from "@/components/ui/section-heading";
import { AUDIENCES } from "@/lib/data/home";

export default function Audiences() {
    return (
        <section id="para-quien" className="scroll-mt-24 py-20">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
                <SectionHeading
                    eyebrow="Para quién"
                    title="Una plataforma para enseñar y aprender"
                    description="Los cursos son gratuitos y públicos. Cada docente decide si su curso es para docentes, estudiantes o ambos."
                />

                <ul className="grid gap-4 md:grid-cols-2 max-w-[1040px] mx-auto">
                    {AUDIENCES.map(({ id, icon: Icon, title, description, points, image }) => (
                        <li key={id} className="p-3 sm:p-4 pb-7 rounded-3xl bg-surface shadow-card border border-border">
                            <Image
                                src={image.src}
                                alt={image.alt}
                                width={image.width}
                                height={image.height}
                                unoptimized
                                sizes="(min-width: 768px) 500px, 100vw"
                                className="w-full h-auto rounded-2xl"
                            />
                            <div className="px-3 sm:px-4 pt-6">
                                <span className="w-12 h-12 rounded-2xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground">
                                    <Icon aria-hidden="true" className="w-[22px] h-[22px]" strokeWidth={1.8} />
                                </span>
                                <h3 className="mt-5 text-xl font-semibold tracking-tight text-foreground">{title}</h3>
                                <p className="mt-2 text-[15px] leading-relaxed text-muted">{description}</p>
                                <ul className="mt-5 space-y-2.5">
                                    {points.map((point) => (
                                        <li key={point} className="flex items-start gap-2.5 text-[14.5px] text-foreground">
                                            <Check aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0 text-primary" strokeWidth={2.2} />
                                            {point}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </section>
    );
}
