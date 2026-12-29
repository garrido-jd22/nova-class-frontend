import Link from "next/link";
import { GraduationCap, SearchX, ShieldCheck } from "lucide-react";
import Alert from "@/components/ui/alert";
import EmptyState from "@/components/ui/empty-state";
import { ROUTES } from "@/config/routes";
import { SITE } from "@/config/site";
import type { Certificate } from "@/interfaces/learning.interface";
import { formatDate } from "@/lib/format";
import type { ServerResult } from "@/lib/server/api";
import CertificateActions from "./certificate-actions";

/**
 * Certificado público: verificable por código, imprimible como PDF.
 * Se arma en el servidor; solo los botones de copiar e imprimir corren en el navegador.
 */
export default function CertificateView({ code, result }: { code: string; result: ServerResult<Certificate> }) {
    const { data: certificate, error } = result;

    if (error?.status === 404) {
        return (
            <EmptyState
                icon={SearchX}
                title="No encontramos este certificado"
                description={`Revisa que el código ${code.toUpperCase()} esté bien escrito.`}
                action={<Link href={ROUTES.home} className="font-semibold text-primary hover:underline">Ir al inicio</Link>}
            />
        );
    }
    if (error || !certificate) return <Alert message={error?.message ?? "No fue posible verificar el certificado."} />;

    return (
        <>
            <div className="print:hidden mb-6 flex flex-col sm:flex-row sm:items-center gap-4 sm:justify-between">
                <p className="inline-flex items-center gap-2 text-[14.5px] font-medium text-emerald-700 dark:text-emerald-400">
                    <ShieldCheck aria-hidden="true" className="w-5 h-5" /> Certificado válido, emitido por {SITE.name}
            </p>
                <CertificateActions />
            </div>

            {/* Colores fijos: el certificado se ve e imprime igual con tema claro u oscuro. */}
            <div className="overflow-x-auto print:overflow-visible">
                <article
                    aria-label={`Certificado de ${certificate.nombre_estudiante}`}
                    className="certificate relative mx-auto min-w-[640px] aspect-[297/210] bg-white text-slate-900 rounded-2xl print:rounded-none shadow-[0_20px_50px_rgb(15,23,42,0.12)] print:shadow-none p-3 sm:p-4"
                >
                    <div className="h-full rounded-xl border-[3px] border-blue-700 p-1.5">
                        <div className="h-full rounded-lg border border-blue-200 flex flex-col items-center justify-between text-center px-10 py-8">
                            <div className="flex items-center gap-2.5">
                                <span className="w-9 h-9 rounded-full flex items-center justify-center bg-blue-700 text-white">
                                    <GraduationCap aria-hidden="true" className="w-5 h-5" strokeWidth={1.8} />
                                </span>
                                <span className="text-[19px] font-bold tracking-tight">
                                    Nova<span className="text-blue-700">Class</span>
                                </span>
                            </div>

                            <div>
                                <p className="text-[13px] font-semibold uppercase tracking-[0.25em] text-blue-700">
                                    Certificado de aprobación
                                </p>
                                <p className="mt-5 text-[15px] text-slate-600">Se certifica que</p>
                                <p className="mt-2 text-[34px] leading-tight font-semibold tracking-tight break-words">
                                    {certificate.nombre_estudiante}
                                </p>
                                <p className="mt-4 text-[15px] text-slate-600">aprobó el curso</p>
                                <p className="mt-2 text-[22px] leading-snug font-semibold text-blue-800 break-words">
                                    {certificate.titulo_curso}
                                </p>
                                {certificate.horas !== null && (
                                    <p className="mt-2 text-[14px] text-slate-600">
                                        con una intensidad de {certificate.horas} {certificate.horas === 1 ? "hora" : "horas"}
                                    </p>
                                )}
                            </div>

                            <div className="w-full grid grid-cols-3 items-end gap-6 text-[13px]">
                                <div className="text-left">
                                    <p className="font-semibold">{formatDate(certificate.fecha_emision)}</p>
                                    <p className="text-slate-500">Fecha de emisión</p>
                                </div>
                                <div>
                                    <p className="font-semibold border-t border-slate-300 pt-2 break-words">{certificate.docentes}</p>
                                    <p className="text-slate-500">Docente del curso</p>
                                </div>
                                <div className="text-right">
                                    <p className="font-semibold font-mono tracking-wide">{certificate.codigo}</p>
                                    <p className="text-slate-500">Código de verificación</p>
                                </div>
                            </div>
                        </div>
                    </div>
                </article>
            </div>
            <p className="print:hidden mt-4 text-center text-[13px] text-muted">
                Cualquier persona puede comprobar este certificado con su código en esta misma dirección.
            </p>
        </>
    );
}
