import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

interface EmptyStateProps {
    icon: LucideIcon;
    title: string;
    description?: string;
    action?: ReactNode;
}

/** Mensaje cuando una lista está vacía. */
export default function EmptyState({ icon: Icon, title, description, action }: EmptyStateProps) {
    return (
        <div className="py-14 px-6 flex flex-col items-center text-center rounded-2xl border border-dashed border-border">
            <Icon aria-hidden="true" className="w-9 h-9 text-muted" strokeWidth={1.6} />
            <p className="mt-3 text-[16px] font-semibold text-foreground">{title}</p>
            {description && <p className="mt-1 max-w-md text-[14.5px] text-muted">{description}</p>}
            {action && <div className="mt-5">{action}</div>}
        </div>
    );
}
