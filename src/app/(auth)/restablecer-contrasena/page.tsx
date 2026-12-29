import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AuthCard from "@/features/auth/components/auth-card";
import ResetPasswordForm from "@/features/auth/components/reset-password-form";
import { ROUTES } from "@/config/routes";

export const metadata: Metadata = { title: "Nueva contraseña" };

export default function ResetPasswordPage({ searchParams }: PageProps<"/restablecer-contrasena">) {
    return (
        <AuthCard
            title="Crea una contraseña nueva"
            description="Úsala para entrar a partir de ahora."
            footer={
                <Link href={ROUTES.forgotPassword} className="font-semibold text-primary hover:underline">
                    Pedir otro enlace
                </Link>
            }
        >
            <Suspense>
                <ResetPasswordForm searchParams={searchParams} />
            </Suspense>
        </AuthCard>
    );
}
