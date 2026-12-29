import type { ReactNode } from "react";

/** Tarjeta de una sección del perfil. */
export default function ProfileSection({
    title,
    description,
    children,
}: {
    title: string;
    description?: string;
    children: ReactNode;
}) {
    return (
        <section className="p-5 sm:p-6 rounded-3xl bg-surface shadow-card border border-border space-y-4">
            <div>
                <h2 className="text-[17px] font-semibold text-foreground">{title}</h2>
                {description && <p className="mt-0.5 text-[14px] text-muted">{description}</p>}
            </div>
            {children}
        </section>
    );
}
