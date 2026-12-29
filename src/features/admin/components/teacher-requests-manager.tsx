"use client";

import { ChevronLeft, ChevronRight, Inbox } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import { REQUEST_STATUS_FILTERS } from "@/config/teacher-requests";
import { useTeacherRequestsAdmin } from "@/hooks/use-teacher-requests-admin";
import TeacherRequestItem from "./teacher-request-item";

/** Bandeja de solicitudes de docente con filtro por estado. */
export default function TeacherRequestsManager() {
    const { status, page, totalPages, data, loading, error, savingId, changeStatus, setPage, resolve } =
        useTeacherRequestsAdmin();

    return (
        <div className="space-y-5">
            <div role="tablist" aria-label="Filtrar por estado" className="flex gap-2 overflow-x-auto pb-1 -mx-1 px-1">
                {REQUEST_STATUS_FILTERS.map((filter) => (
                    <button
                        key={filter.value || "todas"}
                        type="button"
                        role="tab"
                        aria-selected={status === filter.value}
                        onClick={() => changeStatus(filter.value)}
                        className={`shrink-0 h-9 px-4 rounded-full text-[14px] font-medium border transition-colors cursor-pointer ${
                            status === filter.value
                                ? "bg-primary text-primary-foreground border-primary"
                                : "bg-surface text-foreground border-border hover:border-primary"
                        }`}
                    >
                        {filter.label}
                    </button>
                ))}
            </div>

            {error && <Alert message={error} />}

            {loading && !data ? (
                <div className="space-y-3">
                    {[0, 1].map((item) => (
                        <div key={item} className="h-40 rounded-2xl bg-surface-muted animate-pulse" />
                    ))}
                </div>
            ) : data && data.elementos.length > 0 ? (
                <div className={`space-y-3 transition-opacity ${loading ? "opacity-60" : ""}`}>
                    {data.elementos.map((request) => (
                        <TeacherRequestItem
                            key={request.id}
                            request={request}
                            saving={savingId === request.id}
                            onResolve={resolve}
                        />
                    ))}
                </div>
            ) : (
                <div className="py-14 flex flex-col items-center text-center rounded-2xl border border-dashed border-border">
                    <Inbox aria-hidden="true" className="w-8 h-8 text-muted" strokeWidth={1.6} />
                    <p className="mt-3 text-[15px] text-muted">No hay solicitudes en esta vista.</p>
                </div>
            )}

            {data && totalPages > 1 && (
                <div className="flex items-center justify-end gap-2 text-[14px] text-muted">
                    <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => setPage(page - 1)} aria-label="Página anterior">
                        <ChevronLeft aria-hidden="true" className="w-4 h-4" />
                    </Button>
                    <span>
                        Página {page} de {totalPages}
                    </span>
                    <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => setPage(page + 1)} aria-label="Página siguiente">
                        <ChevronRight aria-hidden="true" className="w-4 h-4" />
                    </Button>
                </div>
            )}
        </div>
    );
}
