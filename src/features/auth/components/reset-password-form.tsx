"use client";

import { use } from "react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import ButtonLink from "@/components/ui/button-link";
import FormField from "@/components/ui/form-field";
import PasswordStrength from "@/components/ui/password-strength";
import { ROUTES } from "@/config/routes";
import { useResetPasswordForm } from "@/hooks/use-reset-password-form";

interface ResetPasswordFormProps {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function ResetPasswordForm({ searchParams }: ResetPasswordFormProps) {
    const params = use(searchParams);
    const token = typeof params.token === "string" ? params.token : null;
    const { values, errors, formError, done, submitting, setField, handleSubmit } = useResetPasswordForm(token);

    if (done) {
        return (
            <div className="space-y-5">
                <Alert tone="success" message="Tu contraseña se actualizó y cerramos las sesiones abiertas." />
                <ButtonLink href={ROUTES.login} className="w-full">
                    Iniciar sesión
                </ButtonLink>
            </div>
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {formError && <Alert message={formError} />}
            <FormField
                label="Contraseña nueva"
                type="password"
                autoComplete="new-password"
                value={values.contrasena}
                onChange={(event) => setField("contrasena", event.target.value)}
                error={errors.contrasena}
                disabled={!token}
            />
            <PasswordStrength value={values.contrasena} />
            <FormField
                label="Repite la contraseña"
                type="password"
                autoComplete="new-password"
                value={values.confirmacion}
                onChange={(event) => setField("confirmacion", event.target.value)}
                error={errors.confirmacion}
                disabled={!token}
            />
            <Button type="submit" loading={submitting} disabled={!token} className="w-full">
                Guardar contraseña
            </Button>
        </form>
    );
}
