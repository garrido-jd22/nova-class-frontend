import { LoaderCircle } from "lucide-react";
import type { ComponentProps } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonProps extends ComponentProps<"button"> {
    variant?: ButtonVariant;
    size?: ButtonSize;
    loading?: boolean;
}

/** Botón con variantes y estado de carga. */
export default function Button({
    variant,
    size,
    loading = false,
    className,
    children,
    disabled,
    type = "button",
    ...props
}: ButtonProps) {
    return (
        <button
            {...props}
            type={type}
            disabled={disabled || loading}
            aria-busy={loading || undefined}
            className={buttonClasses(variant, size, className)}
        >
            {loading && <LoaderCircle aria-hidden="true" className="w-4 h-4 animate-spin" />}
            {children}
        </button>
    );
}
