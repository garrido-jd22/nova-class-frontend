import type { ReactNode } from "react";

interface PageHeaderProps {
    title: string;
    description?: string;
    actions?: ReactNode;
}

/** Título de página de la plataforma, con acciones a la derecha (abajo en móvil). */
export default function PageHeader({ title, description, actions }: PageHeaderProps) {
    return (
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
            <div className="min-w-0">
                <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-foreground break-words">{title}</h1>
                {description && <p className="mt-1.5 text-[15px] text-muted">{description}</p>}
            </div>
            {actions && <div className="flex flex-wrap gap-3 shrink-0">{actions}</div>}
        </div>
    );
}
