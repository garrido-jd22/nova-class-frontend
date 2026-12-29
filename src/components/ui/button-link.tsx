import Link from "next/link";
import type { ComponentProps } from "react";
import { buttonClasses, type ButtonSize, type ButtonVariant } from "./button-styles";

interface ButtonLinkProps extends ComponentProps<typeof Link> {
    variant?: ButtonVariant;
    size?: ButtonSize;
}

/** Enlace con aspecto de botón. */
export default function ButtonLink({ variant, size, className, ...props }: ButtonLinkProps) {
    return <Link {...props} className={buttonClasses(variant, size, className)} />;
}
