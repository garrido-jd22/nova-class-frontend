import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/page-header";
import UsersAdminSection from "@/features/admin/components/users-admin-section";

export const metadata: Metadata = { title: "Usuarios" };

export default function AdminUsersPage() {
    return (
        <div className="space-y-6">
            <PageHeader title="Usuarios" description="Asigna roles y activa o desactiva cuentas." />
            <Suspense fallback={<div className="h-80 rounded-2xl bg-surface-muted animate-pulse" />}>
                <UsersAdminSection />
            </Suspense>
        </div>
    );
}
