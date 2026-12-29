import SectionHeading from "@/components/ui/section-heading";
import { STEPS } from "@/lib/data/home";

export default function HowItWorks() {
    return (
        <section id="como-funciona" className="scroll-mt-24 py-20 bg-surface border-y border-border">
            <div className="max-w-[1220px] mx-auto px-4 sm:px-6">
                <SectionHeading
                    eyebrow="Cómo funciona"
                    title="De la idea del docente al certificado"
                    description="Cada curso lo construye su docente, paso a paso, y lo presenta como mejor funcione para su grupo."
                />

                <ol className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                    {STEPS.map((step, index) => (
                        <li key={step.id} className="relative p-6 rounded-3xl bg-background border border-border">
                            <span className="w-9 h-9 rounded-full flex items-center justify-center bg-primary text-primary-foreground text-[15px] font-semibold">
                                {index + 1}
                            </span>
                            <h3 className="mt-4 text-[16.5px] font-semibold tracking-tight text-foreground">{step.title}</h3>
                            <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{step.description}</p>
                        </li>
                    ))}
                </ol>
            </div>
        </section>
    );
}
