"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import type { OtpResendResponse } from "@/interfaces/user.interface";
import { ApiError } from "@/lib/services/api.service";
import { toast } from "@/lib/stores/toast.store";

export const OTP_LENGTH = 5;

export interface OtpActions {
    verify: (code: string) => Promise<unknown>;
    resend: () => Promise<OtpResendResponse>;
}

/** Código enviado al correo (desbloqueo o registro): validación, envío y reenvío con cuenta regresiva. */
export function useOtpForm(initialWait: number, actions: OtpActions, onVerified: () => void) {
    const [code, setCode] = useState("");
    const [error, setError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [resending, setResending] = useState(false);
    const [secondsLeft, setSecondsLeft] = useState(initialWait);

    useEffect(() => {
        if (secondsLeft <= 0) return;
        const timer = setTimeout(() => setSecondsLeft((value) => value - 1), 1000);
        return () => clearTimeout(timer);
    }, [secondsLeft]);

    const changeCode = useCallback((value: string) => {
        setCode(value.replace(/\D/g, "").slice(0, OTP_LENGTH));
        setError(null);
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (code.length !== OTP_LENGTH) {
                setError(`Escribe los ${OTP_LENGTH} dígitos del código.`);
                return;
            }
            setSubmitting(true);
            try {
                await actions.verify(code);
                onVerified();
            } catch (err) {
                if (err instanceof ApiError && err.codigo === "CODIGO_OTP_INVALIDO") {
                    const left = (err.detalles as { intentos_restantes?: number } | undefined)?.intentos_restantes;
                    setError(left ? `${err.message} Te quedan ${left} ${left === 1 ? "intento" : "intentos"}.` : err.message);
                } else {
                    setError(err instanceof ApiError ? err.message : "No fue posible validar el código.");
                }
                setCode("");
                setSubmitting(false);
            }
        },
        [code, actions, onVerified]
    );

    const resend = useCallback(async () => {
        setResending(true);
        setError(null);
        try {
            const response = await actions.resend();
            toast.success(response.mensaje);
            setSecondsLeft(response.segundos_para_reenviar);
            setCode("");
        } catch (err) {
            if (err instanceof ApiError) {
                const wait = (err.detalles as { segundos_espera?: number } | undefined)?.segundos_espera;
                if (wait) setSecondsLeft(wait);
                setError(err.message);
            } else {
                setError("No fue posible enviar otro código.");
            }
        } finally {
            setResending(false);
        }
    }, [actions]);

    return { code, error, submitting, resending, secondsLeft, changeCode, handleSubmit, resend };
}
