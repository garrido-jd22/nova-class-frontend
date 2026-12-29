"use client";

import { useCallback, useMemo, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/config/routes";
import type { PendingRegistration, RegisterPayload } from "@/interfaces/user.interface";
import type { AccountType } from "@/types/user.types";
import { ApiError } from "@/lib/services/api.service";
import { confirmRegistration, register, resendRegistrationCode } from "@/lib/services/auth.service";
import {
    isValid,
    validateEmail,
    validateNewPassword,
    validateRequired,
    type FieldErrors,
} from "@/lib/validation/auth";

const INITIAL_VALUES: RegisterPayload = { nombres: "", apellidos: "", correo: "", contrasena: "" };

/** Estado, validación y envío del formulario de registro. */
export function useRegisterForm() {
    const router = useRouter();
    const [values, setValues] = useState(INITIAL_VALUES);
    const [accountType, setAccountType] = useState<AccountType>("estudiante");
    const [errors, setErrors] = useState<FieldErrors<RegisterPayload>>({});
    const [formError, setFormError] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);
    // Tras enviar los datos, el backend espera el código que llegó al correo.
    const [pending, setPending] = useState<PendingRegistration | null>(null);

    const otpActions = useMemo(
        () =>
            pending
                ? {
                      verify: (code: string) => confirmRegistration(pending.id_registro, code),
                      resend: () => resendRegistrationCode(pending.id_registro),
                  }
                : null,
        [pending]
    );

    const finish = useCallback(() => {
        router.replace(ROUTES.dashboard);
        router.refresh();
    }, [router]);

    const cancelPending = useCallback(() => setPending(null), []);

    const setField = useCallback((field: keyof RegisterPayload, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const nextErrors: FieldErrors<RegisterPayload> = {
                nombres: validateRequired(values.nombres, "Escribe tus nombres."),
                apellidos: validateRequired(values.apellidos, "Escribe tus apellidos."),
                correo: validateEmail(values.correo),
                contrasena: validateNewPassword(values.contrasena),
            };
            setErrors(nextErrors);
            setFormError(null);
            if (!isValid(nextErrors)) return;

            setSubmitting(true);
            try {
                const response = await register({
                    nombres: values.nombres.trim(),
                    apellidos: values.apellidos.trim(),
                    correo: values.correo.trim(),
                    contrasena: values.contrasena,
                    tipo_cuenta: accountType,
                });
                setPending(response);
            } catch (error) {
                setFormError(error instanceof ApiError ? error.message : "No fue posible crear la cuenta.");
            } finally {
                setSubmitting(false);
            }
        },
        [values, accountType]
    );

    return {
        values,
        accountType,
        setAccountType,
        errors,
        formError,
        submitting,
        setField,
        handleSubmit,
        pending,
        otpActions,
        finish,
        cancelPending,
    };
}
