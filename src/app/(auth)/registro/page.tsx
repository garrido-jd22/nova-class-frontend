import type { Metadata } from "next";
import Link from "next/link";
import AuthCard from "@/features/auth/components/auth-card";
import RegisterForm from "@/features/auth/components/register-form";
import { ROUTES } from "@/config/routes";

export const metadata: Metadata = { title: "Crear cuenta" };

export default function RegisterPage() {
    return (
        <AuthCard
            title="Crea tu cuenta"
            description="Es gratis. Aprende con cursos abiertos, seas estudiante o padre de familia."
            footer={
                <>
                    ¿Ya tienes cuenta?{" "}
                    <Link href={ROUTES.login} className="font-semibold text-primary hover:underline">
                        Inicia sesión
                    </Link>
                </>
            }
        >
            <RegisterForm />
        </AuthCard>
    );
}
