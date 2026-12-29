/** Marcador de carga para una cuadrícula de tarjetas de curso. */
export default function CardGridSkeleton({ count = 3 }: { count?: number }) {
    return (
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: count }, (_, item) => (
                <div key={item} className="h-64 rounded-2xl bg-surface-muted animate-pulse" />
            ))}
        </div>
    );
}
