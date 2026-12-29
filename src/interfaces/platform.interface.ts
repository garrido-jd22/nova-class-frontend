import type { BrandColor } from "@/types/platform.types";

/** Apariencia que elige el administrador (GET/PUT /configuracion). */
export interface PlatformConfig {
    color: BrandColor;
    actualizado_en?: string | null;
}

export type PlatformConfigPayload = Pick<PlatformConfig, "color">;
