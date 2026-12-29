import type { ReactNode } from "react";

interface AuthCardProps {
    title: string;
    description: string;
    children: ReactNode;
    footer: ReactNode;
}

/** Tarjeta común de las páginas de inicio de sesión y registro. */
export default function AuthCard({ title, description, children, footer }: AuthCardProps) {
    return (
        <div className="w-full max-w-[440px] motion-safe:animate-fade-up">
            <div className="p-7 sm:p-9 rounded-3xl bg-surface border border-border shadow-[0_18px_45px_rgb(15,23,42,0.06)]">
                <h1 className="text-2xl font-semibold tracking-tight text-foreground">{title}</h1>
                <p className="mt-1.5 text-[15px] text-muted">{description}</p>
                <div className="mt-7">{children}</div>
            </div>
            <p className="mt-6 text-center text-[14.5px] text-muted">{footer}</p>
        </div>
    );
}
