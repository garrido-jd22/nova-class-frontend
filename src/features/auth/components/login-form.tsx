"use client";

import { use } from "react";
import Link from "next/link";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import { NEXT_PARAM, ROUTES } from "@/config/routes";
import { useLoginForm } from "@/hooks/use-login-form";
import GoogleSignIn from "./google-sign-in";
import OtpForm from "./otp-form";

interface LoginFormProps {
    searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default function LoginForm({ searchParams }: LoginFormProps) {
    const params = use(searchParams);
    const next = typeof params[NEXT_PARAM] === "string" ? params[NEXT_PARAM] : null;
    const { values, errors, formError, submitting, challenge, otpActions, setField, handleSubmit, goToNext, cancelChallenge } =
        useLoginForm(next);

    if (challenge && otpActions) {
        return <OtpForm challenge={challenge} actions={otpActions} onVerified={goToNext} onCancel={cancelChallenge} />;
    }

    return (
        <div className="space-y-5">
            <GoogleSignIn mode="signin" onSuccess={goToNext} />
            <form noValidate onSubmit={handleSubmit} className="space-y-5">
                {formError && <Alert message={formError} />}
                <FormField
                    label="Correo"
                    type="email"
                    autoComplete="email"
                    value={values.correo}
                    onChange={(event) => setField("correo", event.target.value)}
                    error={errors.correo}
                />
                <FormField
                    label="Contraseña"
                    type="password"
                    autoComplete="current-password"
                    value={values.contrasena}
                    onChange={(event) => setField("contrasena", event.target.value)}
                    error={errors.contrasena}
                />
                <div className="-mt-2 text-right">
                    <Link href={ROUTES.forgotPassword} className="text-[14px] font-medium text-primary hover:underline">
                        ¿Olvidaste tu contraseña?
                    </Link>
                </div>
                <Button type="submit" loading={submitting} className="w-full">
                    Iniciar sesión
                </Button>
            </form>
        </div>
    );
}
