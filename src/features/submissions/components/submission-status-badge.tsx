import { CircleCheck, CircleX, Clock } from "lucide-react";
import { SUBMISSION_STATUS_LABELS } from "@/config/courses";
import type { SubmissionStatus } from "@/types/course.types";

const STYLES: Record<SubmissionStatus, string> = {
    pendiente: "bg-amber-100 text-amber-800 dark:bg-amber-950 dark:text-amber-300",
    aprobada: "bg-emerald-100 text-emerald-800 dark:bg-emerald-950 dark:text-emerald-300",
    rechazada: "bg-red-100 text-red-700 dark:bg-red-950 dark:text-red-300",
};

const ICONS = { pendiente: Clock, aprobada: CircleCheck, rechazada: CircleX } as const;

/** Estado de una entrega, con icono y texto (nunca solo el color). */
export default function SubmissionStatusBadge({ status }: { status: SubmissionStatus }) {
    const Icon = ICONS[status];
    return (
        <span className={`inline-flex items-center gap-1.5 h-7 px-2.5 rounded-full text-[13px] font-semibold ${STYLES[status]}`}>
            <Icon aria-hidden="true" className="w-4 h-4" />
            {SUBMISSION_STATUS_LABELS[status]}
        </span>
    );
}
