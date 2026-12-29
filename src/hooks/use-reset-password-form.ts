"use client";

import { useCallback, useState, type FormEvent } from "react";
import { ApiError } from "@/lib/services/api.service";
import { resetPassword } from "@/lib/services/password.service";
import { isValid, validateNewPassword, type FieldErrors } from "@/lib/validation/auth";

interface ResetValues {
    contrasena: string;
    confirmacion: string;
}

/** Formulario para crear la contraseña nueva con el token del enlace. */
export function useResetPasswordForm(token: string | null) {
    const [values, setValues] = useState<ResetValues>({ contrasena: "", confirmacion: "" });
    const [errors, setErrors] = useState<FieldErrors<ResetValues>>({});
    const [formError, setFormError] = useState<string | null>(
        token ? null : "El enlace no es válido. Solicita uno nuevo."
    );
    const [done, setDone] = useState(false);
    const [submitting, setSubmitting] = useState(false);

    const setField = useCallback((field: keyof ResetValues, value: string) => {
        setValues((prev) => ({ ...prev, [field]: value }));
        setErrors((prev) => ({ ...prev, [field]: undefined }));
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            if (!token) return;
            const nextErrors: FieldErrors<ResetValues> = {
                contrasena: validateNewPassword(values.contrasena),
                confirmacion:
                    values.confirmacion !== values.contrasena ? "Las contraseñas no coinciden." : undefined,
            };
            setErrors(nextErrors);
            setFormError(null);
            if (!isValid(nextErrors)) return;

            setSubmitting(true);
            try {
                await resetPassword(token, values.contrasena);
                setDone(true);
            } catch (err) {
                setFormError(err instanceof ApiError ? err.message : "No fue posible cambiar la contraseña.");
            } finally {
                setSubmitting(false);
            }
        },
        [token, values]
    );

    return { values, errors, formError, done, submitting, setField, handleSubmit };
}
