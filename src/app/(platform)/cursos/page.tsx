import type { Metadata } from "next";
import PageHeader from "@/components/ui/page-header";
import CatalogBrowser from "@/features/catalog/components/catalog-browser";

export const metadata: Metadata = { title: "Catálogo" };

export default function CatalogPage() {
    return (
        <div className="space-y-6">
            <PageHeader title="Catálogo de cursos" description="Cursos publicados por los docentes de NovaClass." />
            <CatalogBrowser />
        </div>
    );
}
