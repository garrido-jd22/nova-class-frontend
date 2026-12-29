import type { Metadata } from "next";
import { Suspense } from "react";
import Logo from "@/components/ui/logo";
import ThemeToggle from "@/components/ui/theme-toggle";
import CertificateView from "@/features/certificates/components/certificate-view";
import type { Certificate as CertificateData } from "@/interfaces/learning.interface";
import { serverGet } from "@/lib/server/api";

export const metadata: Metadata = { title: "Certificado" };

async function Certificate({ params }: { params: Promise<{ codigo: string }> }) {
    const { codigo } = await params;
    const result = await serverGet<CertificateData>(
        `/certificados/${encodeURIComponent(codigo)}`,
        "No fue posible verificar el certificado."
    );
    return <CertificateView code={codigo} result={result} />;
}

/** Página pública: no requiere sesión. El encabezado se muestra al instante y el certificado llega en streaming. */
export default function CertificatePage({ params }: PageProps<"/certificados/[codigo]">) {
    return (
        <div className="min-h-screen bg-surface-muted print:bg-white">
            <header className="print:hidden border-b border-border bg-surface">
                <div className="max-w-5xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
                    <Logo />
                    <ThemeToggle />
                </div>
            </header>

            <main className="max-w-5xl mx-auto px-4 sm:px-6 py-8 sm:py-12 print:p-0 print:max-w-none">
                <Suspense fallback={<div className="aspect-[297/210] rounded-2xl bg-surface animate-pulse" />}>
                    <Certificate params={params} />
                </Suspense>
            </main>
        </div>
    );
}
