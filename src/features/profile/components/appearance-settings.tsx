"use client";

import { Check } from "lucide-react";
import Button from "@/components/ui/button";
import { BRAND_COLORS } from "@/config/brand-colors";
import { SITE } from "@/config/site";
import { useAppearanceForm } from "@/hooks/use-appearance-form";
import type { BrandColor } from "@/types/platform.types";
import ProfileSection from "./profile-section";

/** Vista previa con el color elegido: el contenedor redefine las variables de color. */
function Preview({ color }: { color: BrandColor }) {
    return (
        <div data-color={color} aria-label="Vista previa" role="img" className="rounded-2xl border border-border bg-background p-4 bg-[radial-gradient(80%_70%_at_50%_0%,var(--primary-soft),transparent)]">
            <p className="text-[15px] font-semibold text-foreground">
                Nova<span className="text-primary">Class</span>
                <span className="ml-2 text-[12px] font-medium text-primary">{SITE.tagline}</span>
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
                <span className="inline-flex items-center h-9 px-4 rounded-full bg-primary text-primary-foreground text-[13px] font-semibold">
                    Explorar cursos
                </span>
                <span className="inline-flex items-center h-9 px-4 rounded-full bg-primary-soft text-primary-soft-foreground text-[13px] font-semibold">
                    Mi aprendizaje
                </span>
            </div>
        </div>
    );
}

/** Administrador, dentro de Mi perfil: color principal de toda la plataforma. */
export default function AppearanceSettings() {
    const { color, setColor, saving, dirty, submit, reset } = useAppearanceForm();

    return (
        <form onSubmit={submit} noValidate>
            <ProfileSection title="Apariencia de la plataforma" description="El color principal cambia para todos los usuarios, en modo claro y oscuro.">
                <fieldset>
                    <legend className="sr-only">Color principal</legend>
                    <div className="flex flex-wrap gap-3">
                        {BRAND_COLORS.map((option) => {
                            const selected = color === option.value;
                            return (
                                <label
                                    key={option.value}
                                    className={`inline-flex items-center gap-2.5 pl-1.5 pr-3.5 h-11 rounded-full border cursor-pointer transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary/25 ${
                                        selected ? "border-foreground bg-surface-muted" : "border-border hover:border-muted"
                                    }`}
                                >
                                    <input
                                        type="radio"
                                        name="color"
                                        value={option.value}
                                        checked={selected}
                                        onChange={() => setColor(option.value)}
                                        className="sr-only"
                                    />
                                    <span
                                        aria-hidden="true"
                                        className="w-8 h-8 rounded-full flex items-center justify-center text-white"
                                        style={{ backgroundColor: option.swatch }}
                                    >
                                        {selected && <Check className="w-4 h-4" strokeWidth={2.5} />}
                                    </span>
                                    <span className="text-[14px] font-medium text-foreground">{option.label}</span>
                                </label>
                            );
                        })}
                    </div>
                </fieldset>
                <Preview color={color} />
                <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-3">
                    {dirty && (
                        <Button type="button" variant="secondary" onClick={reset} disabled={saving}>
                            Descartar
                        </Button>
                    )}
                    <Button type="submit" loading={saving} disabled={!dirty}>
                        Guardar color
                    </Button>
                </div>
            </ProfileSection>
        </form>
    );
}
