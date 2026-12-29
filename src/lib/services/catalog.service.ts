import type { CatalogPage } from "@/interfaces/course.interface";
import { apiRequest } from "@/lib/services/api.service";

export function listCatalog(search: string, page: number): Promise<CatalogPage> {
    const params = new URLSearchParams({ pagina: String(page), tamano_pagina: "12" });
    if (search.trim()) params.set("busqueda", search.trim());
    return apiRequest<CatalogPage>(`/catalogo?${params}`);
}

