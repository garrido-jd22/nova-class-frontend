import { STATUS_LABELS } from "@/config/courses";
import type { CourseStatus } from "@/types/course.types";

export default function CourseStatusBadge({ status }: { status: CourseStatus }) {
    const published = status === "publicado";
    return (
        <span
            className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[12.5px] font-semibold ${
                published
                    ? "bg-emerald-100 text-emerald-800 dark:bg-emerald-900/40 dark:text-emerald-300"
                    : "bg-surface-muted text-muted"
            }`}
        >
            <span aria-hidden="true" className={`w-1.5 h-1.5 rounded-full ${published ? "bg-emerald-500" : "bg-muted"}`} />
            {STATUS_LABELS[status]}
        </span>
    );
}
