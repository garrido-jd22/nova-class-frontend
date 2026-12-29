import type { LucideIcon } from "lucide-react";
import type { ComponentProps } from "react";

interface IconButtonProps extends ComponentProps<"button"> {
    icon: LucideIcon;
    label: string;
}

/** Botón de solo icono, con borde y nombre accesible. Tamaño táctil de 40px. */
export default function IconButton({ icon: Icon, label, className = "", ...props }: IconButtonProps) {
    return (
        <button
            type="button"
            aria-label={label}
            title={label}
            {...props}
            className={`w-10 h-10 shrink-0 rounded-xl flex items-center justify-center bg-surface border border-border text-foreground shadow-sm hover:border-primary hover:text-primary hover:bg-primary-soft/40 transition-colors cursor-pointer disabled:opacity-35 disabled:shadow-none disabled:cursor-not-allowed disabled:hover:border-border disabled:hover:text-foreground disabled:hover:bg-surface ${className}`}
        >
            <Icon aria-hidden="true" className="w-[18px] h-[18px]" strokeWidth={2} />
        </button>
    );
}
