interface SectionHeadingProps {
    eyebrow: string;
    title: string;
    description?: string;
}

/** Encabezado común de las secciones: etiqueta, título y descripción. */
export default function SectionHeading({ eyebrow, title, description }: SectionHeadingProps) {
    return (
        <div className="max-w-[680px] mx-auto text-center mb-12">
            <p className="text-[13px] font-semibold uppercase tracking-[0.12em] text-primary mb-3">{eyebrow}</p>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.025em] leading-tight text-foreground">
                {title}
            </h2>
            {description && <p className="mt-4 text-[16.5px] leading-relaxed text-muted">{description}</p>}
        </div>
    );
}
