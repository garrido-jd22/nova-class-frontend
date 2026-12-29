import type { BrandColor } from "@/types/platform.types";

/**
 * Paletas que puede elegir el administrador. Los tonos claro y oscuro de cada una están
 * en globals.css (`[data-color="..."]`); `swatch` es solo la muestra del selector.
 * Todas dejan texto blanco legible sobre el color principal.
 */
export const BRAND_COLORS: readonly { value: BrandColor; label: string; swatch: string }[] = [
    { value: "azul", label: "Azul", swatch: "#2563eb" },
    { value: "indigo", label: "Índigo", swatch: "#4f46e5" },
    { value: "violeta", label: "Violeta", swatch: "#7c3aed" },
    { value: "turquesa", label: "Turquesa", swatch: "#0f766e" },
    { value: "esmeralda", label: "Esmeralda", swatch: "#047857" },
];
