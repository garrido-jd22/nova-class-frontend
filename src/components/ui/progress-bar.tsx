interface ProgressBarProps {
    value: number;
    label?: string;
    className?: string;
}

/** Barra de avance de 0 a 100. */
export default function ProgressBar({ value, label = "Progreso", className = "" }: ProgressBarProps) {
    const percent = Math.min(100, Math.max(0, Math.round(value)));
    return (
        <div
            role="progressbar"
            aria-label={label}
            aria-valuenow={percent}
            aria-valuemin={0}
            aria-valuemax={100}
            className={`h-2 w-full rounded-full bg-surface-muted overflow-hidden ${className}`}
        >
            <div className="h-full rounded-full bg-primary transition-[width] duration-300" style={{ width: `${percent}%` }} />
        </div>
    );
}
