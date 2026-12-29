"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Award, PartyPopper } from "lucide-react";
import Button from "@/components/ui/button";
import ButtonLink from "@/components/ui/button-link";
import { ROUTES } from "@/config/routes";
import { ApiError } from "@/lib/services/api.service";
import { getCertificate } from "@/lib/services/learning.service";
import { toast } from "@/lib/stores/toast.store";

interface CourseCompletedBannerProps {
    courseId: string;
    certificateCode: string | null;
}

/** Curso aprobado: felicitación y acceso al certificado. */
export default function CourseCompletedBanner({ courseId, certificateCode }: CourseCompletedBannerProps) {
    const router = useRouter();
    const [loading, setLoading] = useState(false);

    const issue = async () => {
        setLoading(true);
        try {
            const certificate = await getCertificate(courseId);
            router.push(ROUTES.certificate(certificate.codigo));
        } catch (err) {
            toast.error(err instanceof ApiError ? err.message : "No fue posible generar tu certificado.");
            setLoading(false);
        }
    };

    return (
        <div className="p-4 sm:p-5 rounded-2xl border border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300 flex flex-col sm:flex-row sm:items-center gap-4">
            <div className="flex items-start gap-3 flex-1">
                <PartyPopper aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5" />
                <div className="text-[15px]">
                    <p>
                        <strong className="font-semibold">¡Aprobaste el curso!</strong>{" "}
                        {certificateCode ? "Tu certificado está listo." : "Ya puedes obtener tu certificado."}
                    </p>
                </div>
            </div>
            {certificateCode ? (
                <ButtonLink href={ROUTES.certificate(certificateCode)} className="w-full sm:w-auto">
                    <Award aria-hidden="true" className="w-4 h-4" /> Ver mi certificado
                </ButtonLink>
            ) : (
                <Button onClick={issue} loading={loading} className="w-full sm:w-auto">
                    <Award aria-hidden="true" className="w-4 h-4" /> Obtener mi certificado
                </Button>
            )}
        </div>
    );
}
