"use client";

import { Compass, Search } from "lucide-react";
import Alert from "@/components/ui/alert";
import EmptyState from "@/components/ui/empty-state";
import Pagination from "@/components/ui/pagination";
import { useCatalog } from "@/hooks/use-catalog";
import CatalogCard from "./catalog-card";

/** Búsqueda y cuadrícula de cursos publicados. */
export default function CatalogBrowser() {
    const { search, page, totalPages, data, loading, error, changeSearch, setPage } = useCatalog();

    return (
        <div className="space-y-6">
            <label className="relative block max-w-xl">
                <span className="sr-only">Buscar cursos</span>
                <Search aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                <input
                    type="search"
                    value={search}
                    onChange={(event) => changeSearch(event.target.value)}
                    placeholder="Buscar por título o tema"
                    className="w-full h-11 pl-10 pr-4 rounded-xl bg-surface text-foreground text-[15px] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15"
                />
            </label>

            {error && <Alert message={error} />}

            {loading && !data ? (
                <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
                    {[0, 1, 2].map((item) => (
                        <div key={item} className="h-72 rounded-2xl bg-surface-muted animate-pulse" />
                    ))}
                </div>
            ) : data && data.elementos.length > 0 ? (
                <div className={`grid gap-5 sm:grid-cols-2 lg:grid-cols-3 transition-opacity ${loading ? "opacity-60" : ""}`}>
                    {data.elementos.map((course) => (
                        <CatalogCard key={course.id} course={course} />
                    ))}
                </div>
            ) : (
                <EmptyState
                    icon={Compass}
                    title={search ? "No encontramos cursos con esa búsqueda" : "Todavía no hay cursos publicados para ti"}
                    description="Cuando los docentes publiquen cursos, aparecerán aquí."
                />
            )}

            <Pagination page={page} totalPages={totalPages} onChange={setPage} />
        </div>
    );
}
