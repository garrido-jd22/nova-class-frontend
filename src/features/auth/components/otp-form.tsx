"use client";

import { ArrowLeft, MailCheck } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import { OTP_LENGTH, useOtpForm, type OtpActions } from "@/hooks/use-otp-form";

interface OtpFormProps {
    /** Mensaje y correo enmascarado que devolvió el backend. */
    challenge: { mensaje: string; correo: string; segundos_para_reenviar: number };
    actions: OtpActions;
    submitLabel?: string;
    onVerified: () => void;
    onCancel: () => void;
}

/** Paso para escribir el código que llega al correo (desbloqueo de cuenta o confirmación del registro). */
export default function OtpForm({ challenge, actions, submitLabel = "Verificar y entrar", onVerified, onCancel }: OtpFormProps) {
    const { code, error, submitting, resending, secondsLeft, changeCode, handleSubmit, resend } = useOtpForm(
        challenge.segundos_para_reenviar,
        actions,
        onVerified
    );

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
            <div className="flex items-start gap-3 p-4 rounded-2xl bg-primary-soft text-primary-soft-foreground">
                <MailCheck aria-hidden="true" className="w-5 h-5 shrink-0 mt-0.5" />
                <p className="text-[14.5px]">
                    {challenge.mensaje} Lo enviamos a <strong className="font-semibold break-all">{challenge.correo}</strong>.
                </p>
            </div>
            {error && <Alert message={error} />}

            <div>
                <label htmlFor="codigo-otp" className="block text-[14px] font-medium text-foreground mb-1.5">
                    Código de verificación
                </label>
                <input
                    id="codigo-otp"
                    value={code}
                    onChange={(event) => changeCode(event.target.value)}
                    inputMode="numeric"
                    autoComplete="one-time-code"
                    maxLength={OTP_LENGTH}
                    placeholder="•••••"
                    autoFocus
                    aria-invalid={error ? true : undefined}
                    className="w-full h-14 px-4 rounded-xl bg-surface text-foreground text-center text-2xl font-semibold tracking-[0.6em] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
                />
                <p className="mt-1.5 text-[13px] text-muted">El código tiene {OTP_LENGTH} dígitos y vence en 5 minutos.</p>
            </div>

            <Button type="submit" loading={submitting} className="w-full">
                {submitLabel}
            </Button>

            <div className="flex flex-col-reverse sm:flex-row sm:items-center sm:justify-between gap-3">
                <button
                    type="button"
                    onClick={onCancel}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-muted hover:text-primary cursor-pointer"
                >
                    <ArrowLeft aria-hidden="true" className="w-4 h-4" /> Volver
                </button>
                <Button variant="secondary" size="sm" onClick={resend} loading={resending} disabled={secondsLeft > 0}>
                    {secondsLeft > 0 ? `Reenviar código en ${secondsLeft} s` : "Reenviar código"}
                </Button>
            </div>
        </form>
    );
}
