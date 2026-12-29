/** Estilos compartidos por <Button> y <ButtonLink>. */

export type ButtonVariant = "primary" | "secondary" | "ghost" | "danger";
export type ButtonSize = "sm" | "md" | "lg";

const BASE =
    "inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary";

const VARIANTS: Record<ButtonVariant, string> = {
    primary: "bg-primary text-primary-foreground hover:bg-primary-hover shadow-sm",
    secondary: "bg-surface text-foreground border border-border hover:border-primary hover:text-primary",
    ghost: "text-foreground hover:text-primary",
    danger: "bg-surface text-red-600 border border-border hover:border-red-500 dark:text-red-400",
};

const SIZES: Record<ButtonSize, string> = {
    sm: "h-9 px-4 text-[14px]",
    md: "h-11 px-6 text-[15px]",
    lg: "h-12 px-7 text-[16px]",
};

export function buttonClasses(variant: ButtonVariant = "primary", size: ButtonSize = "md", className = "") {
    return `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`;
}
