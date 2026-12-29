import type { LucideIcon } from "lucide-react";

/** Tarjeta con icono, título y descripción (hero, enfoque, roles). */
export interface FeatureItem {
    id: string;
    icon: LucideIcon;
    title: string;
    description: string;
}

/** Paso numerado de la sección "Cómo funciona". */
export interface StepItem {
    id: string;
    title: string;
    description: string;
}

/** Imagen estática de /public con su texto alternativo. */
export interface ImageItem {
    src: string;
    alt: string;
    width: number;
    height: number;
}

/** Perfil de usuario mostrado en la sección "Para quién". */
export interface AudienceItem extends FeatureItem {
    points: readonly string[];
    image: ImageItem;
}
