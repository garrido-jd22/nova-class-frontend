import type { Metadata } from "next";
import { Suspense } from "react";
import PageHeader from "@/components/ui/page-header";
import TeacherRequestsSection from "@/features/admin/components/teacher-requests-section";

export const metadata: Metadata = { title: "Solicitudes de docente" };

export default function AdminRequestsPage() {
    return (
        <div className="space-y-6">
            <PageHeader
                title="Solicitudes de docente"
                description="Al aprobar, la persona pasa a ser docente y recibe un correo."
            />
            <Suspense fallback={<div className="h-80 rounded-2xl bg-surface-muted animate-pulse" />}>
                <TeacherRequestsSection />
            </Suspense>
        </div>
    );
}
