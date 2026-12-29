"use client";

import { createContext, useContext, type ReactNode } from "react";
import { DEFAULT_PLATFORM_CONFIG } from "@/config/site";
import type { PlatformConfig } from "@/interfaces/platform.interface";

const PlatformConfigContext = createContext<PlatformConfig>(DEFAULT_PLATFORM_CONFIG);

/** Lleva la configuración del administrador a los componentes de cliente. */
export default function PlatformConfigProvider({ value, children }: { value: PlatformConfig; children: ReactNode }) {
    return <PlatformConfigContext value={value}>{children}</PlatformConfigContext>;
}

export const usePlatformConfig = () => useContext(PlatformConfigContext);
