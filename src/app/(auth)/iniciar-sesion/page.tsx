import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import AuthCard from "@/features/auth/components/auth-card";
import LoginForm from "@/features/auth/components/login-form";
import { ROUTES } from "@/config/routes";

export const metadata: Metadata = { title: "Iniciar sesión" };

export default function LoginPage({ searchParams }: PageProps<"/iniciar-sesion">) {
    return (
        <AuthCard
            title="Iniciar sesión"
            description="Entra para continuar con tus cursos."
            footer={
                <>
                    ¿No tienes cuenta?{" "}
                    <Link href={ROUTES.register} className="font-semibold text-primary hover:underline">
                        Créala gratis
                    </Link>
                </>
            }
        >
            <Suspense>
                <LoginForm searchParams={searchParams} />
            </Suspense>
        </AuthCard>
    );
}
