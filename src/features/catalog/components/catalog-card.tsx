import Link from "next/link";
import { Layers, PlayCircle } from "lucide-react";
import Avatar from "@/components/ui/avatar";
import { AUDIENCE_LABELS } from "@/config/courses";
import { ROUTES } from "@/config/routes";
import CourseCover from "@/features/courses/components/course-cover";
import type { CatalogCourse } from "@/interfaces/course.interface";
import { plural } from "@/lib/format";

export default function CatalogCard({ course }: { course: CatalogCourse }) {
    return (
        <Link
            href={ROUTES.catalogCourse(course.id)}
            className="group flex flex-col rounded-2xl bg-surface shadow-card border border-border overflow-hidden hover:border-primary hover:shadow-[0_12px_30px_rgb(15,23,42,0.08)] transition"
        >
            <CourseCover title={course.titulo} imageUrl={course.portada_url} className="h-32" />
            <div className="flex-1 flex flex-col p-5">
                <span className="text-[12.5px] font-semibold text-primary">{AUDIENCE_LABELS[course.audiencia]}</span>
                <h3 className="mt-1 text-[17px] font-semibold leading-snug text-foreground group-hover:text-primary break-words">
                    {course.titulo}
                </h3>
                {course.resumen && <p className="mt-1.5 text-[14px] text-muted line-clamp-2">{course.resumen}</p>}
                <div className="mt-auto pt-4 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] text-muted">
                    <span className="inline-flex items-center gap-1.5">
                        <Layers aria-hidden="true" className="w-3.5 h-3.5" />
                        {plural(course.total_modulos, "módulo", "módulos")}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                        <PlayCircle aria-hidden="true" className="w-3.5 h-3.5" />
                        {plural(course.total_lecciones, "lección", "lecciones")}
                    </span>
                </div>
                <p className="mt-3 flex items-center gap-2 text-[13px] text-muted min-w-0">
                    <Avatar name={course.docente} src={course.docente_foto_url} className="!w-6 !h-6 !text-[10px]" />
                    <span className="truncate">Por {course.docente}</span>
                </p>
            </div>
        </Link>
    );
}
