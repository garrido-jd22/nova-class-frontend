import type { CSSProperties } from "react";
import type { FeatureItem } from "@/interfaces/home.interface";

interface FeatureCardProps {
    feature: FeatureItem;
    style?: CSSProperties;
}

/** Tarjeta con icono, título y descripción. Reutilizada en el hero y en "Enfoque". */
export default function FeatureCard({ feature, style }: FeatureCardProps) {
    const { icon: Icon, title, description } = feature;

    return (
        <li
            style={style}
            className="group flex flex-col gap-4 p-6 rounded-3xl bg-surface shadow-card border border-border hover:-translate-y-1 hover:border-primary/40 hover:shadow-[0_18px_40px_rgb(37,99,235,0.12)] transition-[translate,box-shadow,border-color] duration-300 motion-safe:animate-fade-up"
        >
            <span className="w-12 h-12 shrink-0 rounded-2xl flex items-center justify-center bg-primary-soft text-primary-soft-foreground group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                <Icon aria-hidden="true" className="w-[22px] h-[22px]" strokeWidth={1.8} />
            </span>
            <div>
                <h3 className="text-[16.5px] font-semibold tracking-tight text-foreground">{title}</h3>
                <p className="mt-1.5 text-[14.5px] leading-relaxed text-muted">{description}</p>
            </div>
        </li>
    );
}
