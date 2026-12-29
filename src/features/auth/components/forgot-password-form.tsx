"use client";

import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import { useForgotPasswordForm } from "@/hooks/use-forgot-password-form";

export default function ForgotPasswordForm() {
    const { email, error, formError, sentMessage, submitting, changeEmail, handleSubmit } = useForgotPasswordForm();

    if (sentMessage) {
        return (
            <div className="space-y-4">
                <Alert tone="success" message={sentMessage} />
                <p className="text-[14px] text-muted">
                    Revisa también la carpeta de spam. El enlace vence en unos minutos.
                </p>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {formError && <Alert message={formError} />}
            <FormField
                label="Correo de tu cuenta"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(event) => changeEmail(event.target.value)}
                error={error}
            />
            <Button type="submit" loading={submitting} className="w-full">
                Enviar enlace
            </Button>
        </form>
    );
}
