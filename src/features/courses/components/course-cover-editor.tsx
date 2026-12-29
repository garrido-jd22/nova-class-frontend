"use client";

import { useState } from "react";
import { ImagePlus, Trash2 } from "lucide-react";
import Button from "@/components/ui/button";
import { MAX_IMAGE_MB } from "@/config/profile";
import type { CourseDetail } from "@/interfaces/course.interface";
import { removeCourseCover, uploadCourseCover } from "@/lib/services/courses.service";
import { toast } from "@/lib/stores/toast.store";
import ImageUploadButton from "@/features/profile/components/image-upload-button";
import CourseCover from "./course-cover";

interface CourseCoverEditorProps {
    course: CourseDetail;
    busy: boolean;
    run: (action: () => Promise<CourseDetail>, successMessage?: string) => Promise<boolean>;
}

/** Portada del curso: el docente sube una imagen o la quita y vuelven las iniciales. */
export default function CourseCoverEditor({ course, busy, run }: CourseCoverEditorProps) {
    const [uploading, setUploading] = useState(false);

    const change = async (file: File | null) => {
        if (!file) return;
        if (file.size > MAX_IMAGE_MB * 1024 * 1024) {
            toast.error(`La imagen pesa más de ${MAX_IMAGE_MB} MB.`);
            return;
        }
        setUploading(true);
        await run(() => uploadCourseCover(course.id, file), "Portada actualizada.");
        setUploading(false);
    };

    return (
        <section aria-labelledby="portada-curso" className="p-5 sm:p-8 rounded-3xl bg-surface shadow-card border border-border">
            <div className="grid gap-6 md:grid-cols-[minmax(0,22rem)_1fr] md:items-center">
                <CourseCover
                    title={course.titulo}
                    imageUrl={course.portada_url}
                    className="aspect-video w-full rounded-2xl"
                    sizes="(min-width: 768px) 352px, 100vw"
                />
                <div className="space-y-3">
                    <h2 id="portada-curso" className="text-[17px] font-semibold text-foreground">
                        Portada del curso
                    </h2>
                    <p className="text-[14.5px] text-muted">
                        Se muestra en el catálogo y en las tarjetas del curso. Usa una imagen horizontal (16:9), JPG, PNG o
                        WebP de hasta {MAX_IMAGE_MB} MB. Si no subes ninguna, se muestran las iniciales del curso.
                    </p>
                    <div className="flex flex-wrap gap-3 pt-1">
                        <ImageUploadButton
                            label={course.portada_url ? "Cambiar portada" : "Subir portada"}
                            icon={<ImagePlus aria-hidden="true" className="w-4 h-4" />}
                            busy={uploading}
                            disabled={busy}
                            onFile={change}
                        />
                        {course.portada_url && (
                            <Button
                                variant="secondary"
                                size="sm"
                                disabled={busy}
                                onClick={() => run(() => removeCourseCover(course.id), "Quitaste la portada.")}
                            >
                                <Trash2 aria-hidden="true" className="w-4 h-4" /> Quitar portada
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        </section>
    );
}
