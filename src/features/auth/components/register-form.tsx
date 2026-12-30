"use client";

import { GraduationCap, HeartHandshake } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import FormField from "@/components/ui/form-field";
import PasswordStrength from "@/components/ui/password-strength";
import { useRegisterForm } from "@/hooks/use-register-form";
import GoogleSignIn from "./google-sign-in";
import OtpForm from "./otp-form";

const ACCOUNT_TYPES = [
    { value: "estudiante", title: "Quiero aprender", description: "Tomo cursos y obtengo certificados.", icon: GraduationCap },
    { value: "padre", title: "Soy padre o madre", description: "Tomo cursos para acompañar a mis hijos.", icon: HeartHandshake },
] as const;

export default function RegisterForm() {
    const form = useRegisterForm();
    const { values, accountType, setAccountType, errors, formError, submitting, setField, handleSubmit } = form;

    if (form.pending && form.otpActions) {
        return (
            <OtpForm
                challenge={form.pending}
                actions={form.otpActions}
                submitLabel="Confirmar y crear cuenta"
                onVerified={form.finish}
                onCancel={form.cancelPending}
            />
        );
    }

    return (
        <form noValidate onSubmit={handleSubmit} className="space-y-5">
            {formError && <Alert message={formError} />}
            <fieldset>
                <legend className="block text-[14px] font-medium text-foreground mb-1.5">¿Cómo usarás NovaClass?</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                    {ACCOUNT_TYPES.map(({ value, title, description, icon: Icon }) => (
                        <label
                            key={value}
                            className={`flex items-start gap-3 p-3.5 rounded-xl border cursor-pointer transition-colors has-[:focus-visible]:ring-3 has-[:focus-visible]:ring-primary/25 ${
                                accountType === value ? "border-primary bg-primary-soft/50" : "border-border hover:border-primary/50"
                            }`}
                        >
                            <input
                                type="radio"
                                name="tipo_cuenta"
                                value={value}
                                checked={accountType === value}
                                onChange={() => setAccountType(value)}
                                className="sr-only"
                            />
                            <Icon aria-hidden="true" className="w-5 h-5 mt-0.5 shrink-0 text-primary" />
                            <span>
                                <span className="block text-[14.5px] font-semibold text-foreground">{title}</span>
                                <span className="block text-[13px] text-muted">{description}</span>
                            </span>
                        </label>
                    ))}
                </div>
            </fieldset>
            <GoogleSignIn mode="signup" accountType={accountType} onSuccess={form.finish} />
            <div className="grid gap-5 sm:grid-cols-2">
                <FormField
                    label="Nombres"
                    autoComplete="given-name"
                    value={values.nombres}
                    onChange={(event) => setField("nombres", event.target.value)}
                    error={errors.nombres}
                />
                <FormField
                    label="Apellidos"
                    autoComplete="family-name"
                    value={values.apellidos}
                    onChange={(event) => setField("apellidos", event.target.value)}
                    error={errors.apellidos}
                />
            </div>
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
                autoComplete="new-password"
                value={values.contrasena}
                onChange={(event) => setField("contrasena", event.target.value)}
                error={errors.contrasena}
            />
            <PasswordStrength value={values.contrasena} />
            <Button type="submit" loading={submitting} className="w-full">
                Crear cuenta
            </Button>
        </form>
    );
}
