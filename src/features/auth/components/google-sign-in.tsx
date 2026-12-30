"use client";

import { useEffect, useRef, useState } from "react";
import Script from "next/script";
import { LoaderCircle } from "lucide-react";
import Alert from "@/components/ui/alert";
import { GOOGLE_CLIENT_ID, GOOGLE_SCRIPT_URL } from "@/config/google";
import { ApiError } from "@/lib/services/api.service";
import { loginWithGoogle } from "@/lib/services/auth.service";
import type { GoogleCredentialResponse } from "@/types/google.types";
import type { AccountType } from "@/types/user.types";

interface GoogleSignInProps {
    /** Texto del botón: "Iniciar sesión con Google" o "Registrarse con Google". */
    mode: "signin" | "signup";
    /** Registro: tipo de cuenta elegido, por si la cuenta todavía no existe. */
    accountType?: AccountType;
    onSuccess: () => void;
}

/**
 * Botón oficial de Google (Google Identity Services). El script de Google se carga solo en
 * las páginas que lo usan. Google entrega una credencial firmada y el backend la verifica,
 * así que aquí no se maneja ninguna contraseña ni secreto. Sin NEXT_PUBLIC_GOOGLE_CLIENT_ID
 * no se muestra nada.
 */
export default function GoogleSignIn({ mode, accountType, onSuccess }: GoogleSignInProps) {
    const container = useRef<HTMLDivElement>(null);
    const [ready, setReady] = useState(false);
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState<string | null>(null);
    // Google llama al callback más tarde: los refs guardan siempre los valores actuales.
    const latest = useRef({ accountType, onSuccess });
    useEffect(() => {
        latest.current = { accountType, onSuccess };
    }, [accountType, onSuccess]);

    if (!GOOGLE_CLIENT_ID) return null;

    const handleCredential = async ({ credential }: GoogleCredentialResponse) => {
        if (!credential) return;
        setError(null);
        setBusy(true);
        try {
            await loginWithGoogle(credential, latest.current.accountType);
            latest.current.onSuccess();
        } catch (err) {
            setError(err instanceof ApiError ? err.message : "No fue posible continuar con Google.");
            setBusy(false);
        }
    };

    const renderButton = () => {
        const google = window.google;
        const parent = container.current;
        if (!google || !parent) return;
        google.accounts.id.initialize({
            client_id: GOOGLE_CLIENT_ID,
            callback: (response) => void handleCredential(response),
            ux_mode: "popup",
            context: mode,
            use_fedcm_for_button: true,
        });
        parent.replaceChildren();
        google.accounts.id.renderButton(parent, {
            type: "standard",
            theme: "outline",
            size: "large",
            shape: "pill",
            text: mode === "signup" ? "signup_with" : "signin_with",
            logo_alignment: "center",
            width: Math.min(400, Math.max(200, Math.floor(parent.clientWidth))),
            locale: "es",
        });
        setReady(true);
    };

    return (
        <div className="space-y-3">
            <Script src={GOOGLE_SCRIPT_URL} strategy="afterInteractive" onReady={renderButton} />
            {error && <Alert message={error} />}
            <div className="relative min-h-[44px]">
                <div ref={container} className={`flex justify-center ${busy ? "invisible" : ""}`} />
                {(!ready || busy) && (
                    <div
                        aria-live="polite"
                        className="absolute inset-0 flex items-center justify-center gap-2 rounded-full border border-border text-[14px] text-muted"
                    >
                        {busy && <LoaderCircle aria-hidden="true" className="w-4 h-4 animate-spin" />}
                        {busy ? "Entrando con Google…" : "Cargando Google…"}
                    </div>
                )}
            </div>
            <div className="flex items-center gap-3 text-[13px] text-muted" aria-hidden="true">
                <span className="h-px flex-1 bg-border" />
                o con tu correo
                <span className="h-px flex-1 bg-border" />
            </div>
        </div>
    );
}
