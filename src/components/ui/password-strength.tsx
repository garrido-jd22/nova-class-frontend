import { Check, Circle, ShieldAlert, ShieldCheck } from "lucide-react";
import { PASSWORD_RULES, passwordLevel, type PasswordLevel } from "@/lib/validation/password";

const LEVELS: Record<PasswordLevel, { label: string; filled: number; bar: string; text: string }> = {
    mala: { label: "Mala", filled: 1, bar: "bg-red-500", text: "text-red-700 dark:text-red-300" },
    buena: { label: "Buena", filled: 2, bar: "bg-amber-500", text: "text-amber-700 dark:text-amber-300" },
    excelente: { label: "Excelente", filled: 3, bar: "bg-emerald-600 dark:bg-emerald-500", text: "text-emerald-700 dark:text-emerald-300" },
};

/** Medidor de seguridad de la contraseña con la lista de requisitos. No depende solo del color. */
export default function PasswordStrength({ value, id }: { value: string; id?: string }) {
    if (!value) return null;
    const level = passwordLevel(value);
    const { label, filled, bar, text } = LEVELS[level];
    const Icon = level === "mala" ? ShieldAlert : ShieldCheck;

    return (
        <div id={id} className="mt-2 space-y-2" aria-live="polite">
            <div className="flex items-center gap-3">
                <div className="flex flex-1 gap-1.5" aria-hidden="true">
                    {[0, 1, 2].map((i) => (
                        <span key={i} className={`h-1.5 flex-1 rounded-full ${i < filled ? bar : "bg-surface-muted"}`} />
                    ))}
                </div>
                <span className={`inline-flex items-center gap-1 text-[13px] font-semibold ${text}`}>
                    <Icon aria-hidden="true" className="w-4 h-4" /> Seguridad: {label}
                </span>
            </div>
            <ul className="grid gap-x-4 gap-y-1 sm:grid-cols-2 text-[12.5px]">
                {PASSWORD_RULES.map((rule) => {
                    const ok = rule.test(value);
                    return (
                        <li key={rule.id} className={`flex items-center gap-1.5 ${ok ? "text-foreground" : "text-muted"}`}>
                            {ok ? (
                                <Check aria-hidden="true" className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                            ) : (
                                <Circle aria-hidden="true" className="w-3 h-3" />
                            )}
                            <span>
                                {rule.label}
                                <span className="sr-only">{ok ? ": cumple" : ": falta"}</span>
                            </span>
                        </li>
                    );
                })}
                {level !== "excelente" && (
                    <li className="sm:col-span-2 text-muted">Con 12 caracteres o más será excelente.</li>
                )}
            </ul>
        </div>
    );
}
