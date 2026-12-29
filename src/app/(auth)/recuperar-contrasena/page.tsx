import type { Metadata } from "next";
import Link from "next/link";
import AuthCard from "@/features/auth/components/auth-card";
import ForgotPasswordForm from "@/features/auth/components/forgot-password-form";
import { ROUTES } from "@/config/routes";

export const metadata: Metadata = { title: "Recuperar contraseña" };

export default function ForgotPasswordPage() {
    return (
        <AuthCard
            title="Recupera tu contraseña"
            description="Te enviaremos un enlace para crear una nueva."
            footer={
                <Link href={ROUTES.login} className="font-semibold text-primary hover:underline">
                    Volver a iniciar sesión
                </Link>
            }
        >
            <ForgotPasswordForm />
        </AuthCard>
    );
}
