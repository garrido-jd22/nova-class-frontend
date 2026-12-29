import { ChevronLeft, ChevronRight } from "lucide-react";
import Button from "./button";

interface PaginationProps {
    page: number;
    totalPages: number;
    onChange: (page: number) => void;
}

export default function Pagination({ page, totalPages, onChange }: PaginationProps) {
    if (totalPages <= 1) return null;
    return (
        <div className="flex items-center justify-center sm:justify-end gap-2 text-[14px] text-muted">
            <Button variant="secondary" size="sm" disabled={page <= 1} onClick={() => onChange(page - 1)} aria-label="Página anterior">
                <ChevronLeft aria-hidden="true" className="w-4 h-4" />
            </Button>
            <span>
                Página {page} de {totalPages}
            </span>
            <Button variant="secondary" size="sm" disabled={page >= totalPages} onClick={() => onChange(page + 1)} aria-label="Página siguiente">
                <ChevronRight aria-hidden="true" className="w-4 h-4" />
            </Button>
        </div>
    );
}
