"use server";

import { updateTag } from "next/cache";
import { PLATFORM_CONFIG_TAG } from "@/lib/server/platform-config";
import { requireUser } from "@/lib/server/session";

/** Tras guardar la configuración en el backend, refresca la copia en caché de Next. */
export async function refreshPlatformConfig(): Promise<void> {
    await requireUser(["administrador"]);
    updateTag(PLATFORM_CONFIG_TAG);
}
