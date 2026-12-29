/** Barra horizontal de un porcentaje con su valor escrito al lado (nunca solo color). */
export default function ReportMeter({ value, label, tone = "primary" }: { value: number; label: string; tone?: "primary" | "warning" }) {
    const percent = Math.min(100, Math.max(0, Math.round(value)));
    return (
        <div className="flex items-center gap-3">
            <div
                role="meter"
                aria-label={label}
                aria-valuenow={percent}
                aria-valuemin={0}
                aria-valuemax={100}
                className="h-2 flex-1 rounded-full bg-surface-muted overflow-hidden"
            >
                <div
                    className={`h-full rounded-full ${tone === "warning" ? "bg-amber-500 dark:bg-amber-400" : "bg-primary"}`}
                    style={{ width: `${percent}%` }}
                />
            </div>
            <span className="w-11 text-right text-[13px] font-semibold tabular-nums text-foreground">{percent}%</span>
        </div>
    );
}
