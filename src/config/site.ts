import type { PlatformConfig } from "@/interfaces/platform.interface";

/** Datos generales del sitio. Son fijos: el administrador solo elige el color. */
export const SITE = {
    name: "NovaClass",
    tagline: "Neuropedagogía para una práctica docente inclusiva",
    description:
        "Plataforma de cursos gratuitos donde los docentes diseñan experiencias de aprendizaje inclusivas, basadas en neuropedagogía y en el Diseño Universal para el Aprendizaje.",
} as const;

/** Apariencia de fábrica, mientras el administrador no elija otra. */
export const DEFAULT_PLATFORM_CONFIG: PlatformConfig = { color: "azul" };
