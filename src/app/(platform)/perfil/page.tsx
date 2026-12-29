import type { Metadata } from "next";
import { Suspense } from "react";
import ProfileEditor from "@/features/profile/components/profile-editor";

export const metadata: Metadata = { title: "Mi perfil" };

export default function ProfilePage() {
    return (
        <Suspense fallback={<div className="h-96 rounded-3xl bg-surface-muted animate-pulse" />}>
            <ProfileEditor />
        </Suspense>
    );
}
