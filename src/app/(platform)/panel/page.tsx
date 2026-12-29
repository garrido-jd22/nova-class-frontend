import type { Metadata } from "next";
import { Suspense } from "react";
import DashboardWelcome from "@/features/platform/components/dashboard-welcome";

export const metadata: Metadata = { title: "Panel" };

export default function DashboardPage() {
    return (
        <Suspense fallback={<div className="h-44 rounded-3xl bg-surface-muted animate-pulse" />}>
            <DashboardWelcome />
        </Suspense>
    );
}
