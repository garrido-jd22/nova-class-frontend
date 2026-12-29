"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import type { LoginPayload, OtpChallenge } from "@/interfaces/user.interface";
import { safeNextPath } from "@/lib/navigation";
import { ApiError } from "@/lib/services/api.service";
import { isOtpChallenge, login, resendOtp, verifyOtp } from "@/lib/services/auth.service";
import { isValid, validateEmail, validateRequired, type FieldErrors } from "@/lib/validation/auth";

const INITIAL_VALUES: LoginPayload = { correo: "", contrasena: "" };

/** Estado, validación y envío del formulario de inicio de sesión. */
export function useLoginForm(nextPath: string | null) {
    const router = useRouter();
    const [values, setValues] = useState(INITIAL_VALUES);
    const [errors, setErrors] = useState<FieldErrors<LoginPayload>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    // Tras varios intentos fallidos el backend pide el código enviado al correo.
    const [challenge, setChallenge] = useState<OtpChallenge | null>(null);

    const otpActions = useMemo(
        () =>
            challenge
                ? { verify: (code: string) => verifyOtp(challenge.id_desafio, code), resend: () => resendOtp(challenge.id_desafio) }
                : null,
        [challenge]
    );

    const goToNext = useCallback(() => {
        router.replace(safeNextPath(nextPath));
        router.refresh();
    }, [router, nextPath]);

    const cancelChallenge = useCallback(() => {
        setChallenge(null);
        setValues((prev) => ({ ...prev, contrasena: "" }));
    }, []);

    const setField = useCallback((field: keyof LoginPayload, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const nextErrors: FieldErrors<LoginPayload> = {
                correo: validateEmail(values.correo),
                contrasena: validateRequired(values.contrasena, "Escribe tu contraseña."),
            };
            setErrors(nextErrors);
            setFormError(null);
            if (!isValid(nextErrors)) return;

            setSubmitting(true);
            try {
                const response = await login({ correo: values.correo.trim(), contrasena: values.contrasena });
                if (isOtpChallenge(response)) {
                    setChallenge(response);
                    setSubmitting(false);
                    return;
                }
                goToNext();
            } catch (error) {
                setFormError(error instanceof ApiError ? error.message : "No fue posible iniciar sesión.");
                setSubmitting(false);
            }
        },
        [values, goToNext]
    );

    return { values, errors, formError, submitting, challenge, otpActions, setField, handleSubmit, goToNext, cancelChallenge };
}
