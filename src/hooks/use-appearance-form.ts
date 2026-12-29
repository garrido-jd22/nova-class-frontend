"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { usePlatformConfig } from "@/components/providers/platform-config-provider";
import { refreshPlatformConfig } from "@/lib/actions/platform-config.actions";
import { ApiError } from "@/lib/services/api.service";
import { updatePlatformSettings } from "@/lib/services/platform.service";
import { toast } from "@/lib/stores/toast.store";
import type { BrandColor } from "@/types/platform.types";

/** Administrador: color principal de toda la plataforma. */
export function useAppearanceForm() {
    const current = usePlatformConfig();
    const router = useRouter();
    const [color, setColor] = useState<BrandColor>(current.color);
    const [saving, setSaving] = useState(false);

    const submit = async (event: FormEvent) => {
        event.preventDefault();
        setSaving(true);
        try {
            await updatePlatformSettings({ color });
            await refreshPlatformConfig();
            router.refresh();
            toast.success("Color actualizado para toda la plataforma.");
        } catch (err) {
            toast.error(err instanceof ApiError ? err.message : "No fue posible guardar el color.");
        } finally {
            setSaving(false);
        }
    };

    return { color, setColor, saving, dirty: color !== current.color, submit, reset: () => setColor(current.color) };
}
