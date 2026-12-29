"use client";

import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import Alert from "@/components/ui/alert";
import Button from "@/components/ui/button";
import { ROLE_OPTIONS } from "@/config/roles";
import { useUsersAdmin } from "@/hooks/use-users-admin";
import type { UserRole } from "@/types/user.types";
import UsersTable from "./users-table";

const CONTROL_CLASSES =
    "h-11 rounded-xl bg-surface text-foreground text-[15px] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15";

/** Listado de usuarios con búsqueda, filtro por rol, paginación y edición por fila. */
export default function UsersManager({ currentUserId }: { currentUserId: string }) {
    const { search, role, page, totalPages, data, loading, error, savingId, changeSearch, changeRole, setPage, saveUser } =
        useUsersAdmin();

    return (
        <div className="space-y-5">
            <div className="flex flex-col sm:flex-row gap-3">
                <label className="relative flex-1">
                    <span className="sr-only">Buscar por nombre o correo</span>
                    <Search aria-hidden="true" className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-muted" />
                    <input
                        type="search"
                        value={search}
                        onChange={(event) => changeSearch(event.target.value)}
                        placeholder="Buscar por nombre o correo"
                        className={`${CONTROL_CLASSES} w-full pl-10 pr-4`}
                    />
                </label>
                <label>
                    <span className="sr-only">Filtrar por rol</span>
                    <select
                        value={role}
                        onChange={(event) => changeRole(event.target.value as UserRole | "")}
                        className={`${CONTROL_CLASSES} w-full sm:w-52 px-3`}
                    >
                        <option value="">Todos los roles</option>
                        {ROLE_OPTIONS.map((option) => (
                            <option key={option.value} value={option.value}>
                                {option.label}
                            </option>
                        ))}
                    </select>
                </label>
            </div>

            {error && <Alert message={error} />}

            <UsersTable
                users={data?.elementos ?? []}
                loading={loading && !data}
                currentUserId={currentUserId}
                savingId={savingId}
                onSave={saveUser}
            />

            {data && data.total > 0 && (
                <div className="flex items-center justify-between text-[14px] text-muted">
                    <span>
                        {data.total} {data.total === 1 ? "usuario" : "usuarios"}
                    </span>
                    <div className="flex items-center gap-2">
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
                </div>
            )}
        </div>
    );
}
