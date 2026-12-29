"use client";

import { memo } from "react";
import { ROLE_OPTIONS } from "@/config/roles";
import type { UpdateUserPayload, User } from "@/interfaces/user.interface";
import type { UserRole } from "@/types/user.types";

interface UsersTableProps {
    users: readonly User[];
    loading: boolean;
    currentUserId: string;
    savingId: string | null;
    onSave: (id: string, payload: UpdateUserPayload) => void;
}

const SKELETON_ROWS = 5;

function UsersTable({ users, loading, currentUserId, savingId, onSave }: UsersTableProps) {
    return (
        <div className="rounded-2xl border border-border bg-surface shadow-card overflow-hidden">
            {/* En móvil cada fila se muestra como tarjeta; desde md es una tabla. */}
            <table className="w-full text-left text-[14.5px] block md:table">
                <thead className="hidden md:table-header-group bg-surface-muted text-[13px] uppercase tracking-wide text-muted">
                    <tr>
                        <th scope="col" className="px-5 py-3 font-semibold">Usuario</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Rol</th>
                        <th scope="col" className="px-5 py-3 font-semibold">Estado</th>
                    </tr>
                </thead>
                <tbody className="block md:table-row-group divide-y divide-border">
                    {loading &&
                        Array.from({ length: SKELETON_ROWS }, (_, index) => (
                            <tr key={index} className="block md:table-row">
                                <td colSpan={3} className="block md:table-cell px-5 py-4">
                                    <div className="h-5 rounded bg-surface-muted animate-pulse" />
                                </td>
                            </tr>
                        ))}

                    {!loading && users.length === 0 && (
                        <tr className="block md:table-row">
                            <td colSpan={3} className="block md:table-cell px-5 py-10 text-center text-muted">
                                No hay usuarios con esos filtros.
                            </td>
                        </tr>
                    )}

                    {users.map((user) => {
                        const isSelf = user.id === currentUserId;
                        const saving = savingId === user.id;
                        return (
                            <tr key={user.id} className={`block md:table-row py-2 md:py-0 ${saving ? "opacity-60" : ""}`}>
                                <td className="block md:table-cell px-5 pt-3 pb-1 md:py-3.5">
                                    <p className="font-medium text-foreground break-words">{user.nombre_completo}</p>
                                    <p className="text-[13.5px] text-muted break-all">{user.correo}</p>
                                </td>
                                <td className="inline-block md:table-cell pl-5 pr-2 py-2 md:px-5 md:py-3.5">
                                    <select
                                        aria-label={`Rol de ${user.nombre_completo}`}
                                        value={user.rol}
                                        disabled={isSelf || saving}
                                        onChange={(event) => onSave(user.id, { rol: event.target.value as UserRole })}
                                        className="h-9 px-2.5 rounded-lg bg-surface text-foreground border border-border outline-none focus:border-primary disabled:opacity-60"
                                    >
                                        {ROLE_OPTIONS.map((option) => (
                                            <option key={option.value} value={option.value}>
                                                {option.label}
                                            </option>
                                        ))}
                                    </select>
                                </td>
                                <td className="inline-block md:table-cell px-3 py-2 md:px-5 md:py-3.5">
                                    <label className="inline-flex items-center gap-2.5 cursor-pointer">
                                        <input
                                            type="checkbox"
                                            role="switch"
                                            checked={user.activo}
                                            disabled={isSelf || saving}
                                            onChange={(event) => onSave(user.id, { activo: event.target.checked })}
                                            className="w-4 h-4 accent-primary"
                                        />
                                        <span className={user.activo ? "text-foreground" : "text-muted"}>
                                            {user.activo ? "Activo" : "Inactivo"}
                                        </span>
                                    </label>
                                </td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </div>
    );
}

export default memo(UsersTable);
