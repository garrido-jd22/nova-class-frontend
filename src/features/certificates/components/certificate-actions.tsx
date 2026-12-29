"use client";

import { useState } from "react";
import { Check, Download, Link2 } from "lucide-react";
import Button from "@/components/ui/button";
import { toast } from "@/lib/stores/toast.store";

/** Botones del certificado que necesitan el navegador: copiar el enlace e imprimir como PDF. */
export default function CertificateActions() {
    const [copied, setCopied] = useState(false);

    const copyLink = async () => {
        try {
            await navigator.clipboard.writeText(window.location.href);
            setCopied(true);
            toast.success("Enlace copiado. Compártelo para que verifiquen tu certificado.");
            setTimeout(() => setCopied(false), 2000);
        } catch {
            setCopied(false);
            toast.error("No fue posible copiar el enlace. Cópialo desde la barra de direcciones.");
        }
    };

    return (
        <div className="flex flex-wrap gap-3">
            <Button variant="secondary" onClick={copyLink}>
                {copied ? <Check aria-hidden="true" className="w-4 h-4" /> : <Link2 aria-hidden="true" className="w-4 h-4" />}
                {copied ? "Enlace copiado" : "Copiar enlace"}
            </Button>
            <Button onClick={() => window.print()}>
                <Download aria-hidden="true" className="w-4 h-4" /> Descargar PDF
            </Button>
        </div>
    );
}
