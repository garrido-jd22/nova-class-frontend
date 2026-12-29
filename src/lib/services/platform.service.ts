import type { PlatformConfig, PlatformConfigPayload } from "@/interfaces/platform.interface";
import { apiRequest } from "@/lib/services/api.service";

export const getPlatformSettings = () => apiRequest<PlatformConfig>("/configuracion");
export const updatePlatformSettings = (payload: PlatformConfigPayload) =>
    apiRequest<PlatformConfig>("/configuracion", { method: "PUT", body: JSON.stringify(payload) });
