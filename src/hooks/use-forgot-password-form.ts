"use client";

import { useCallback, useState, type FormEvent } from "react";
import { ApiError } from "@/lib/services/api.service";
import { requestPasswordReset } from "@/lib/services/password.service";
import { validateEmail } from "@/lib/validation/auth";

/** Formulario "Olvidé mi contraseña": pide el correo y muestra la confirmación. */
export function useForgotPasswordForm() {
    const [email, setEmail] = useState("");
    const [error, setError] = useState<string | undefined>();
    const [formError, setFormError] = useState<string | null>(null);
    const [sentMessage, setSentMessage] = useState<string | null>(null);
    const [submitting, setSubmitting] = useState(false);

    const changeEmail = useCallback((value: string) => {
        setEmail(value);
        setError(undefined);
    }, []);

    const handleSubmit = useCallback(
        async (event: FormEvent<HTMLFormElement>) => {
            event.preventDefault();
            const emailError = validateEmail(email);
            setError(emailError);
            setFormError(null);
            if (emailError) return;

            setSubmitting(true);
            try {
                const { mensaje } = await requestPasswordReset(email.trim());
                setSentMessage(mensaje);
            } catch (err) {
                setFormError(err instanceof ApiError ? err.message : "No fue posible enviar el correo.");
            } finally {
                setSubmitting(false);
            }
        },
        [email]
    );

    return { email, error, formError, sentMessage, submitting, changeEmail, handleSubmit };
}
