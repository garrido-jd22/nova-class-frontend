/**
 * Formatos de fecha en español para toda la interfaz. La zona horaria es fija para que
 * una fecha se vea igual si la arma el servidor o el navegador.
 */
export const TIME_ZONE = "America/Bogota";
const DATE_FORMAT = new Intl.DateTimeFormat("es", { day: "numeric", month: "short", year: "numeric", timeZone: TIME_ZONE });

export function formatDate(value: string | null | undefined): string {
    return value ? DATE_FORMAT.format(new Date(value)) : "—";
}

/** "1 lección" / "3 lecciones". */
export function plural(count: number, singular: string, pluralForm: string): string {
    return `${count} ${count === 1 ? singular : pluralForm}`;
}

const RELATIVE_FORMAT = new Intl.RelativeTimeFormat("es", { numeric: "auto" });
const STEPS: [Intl.RelativeTimeFormatUnit, number][] = [
    ["minute", 60],
    ["hour", 24],
    ["day", 7],
];

/** "hace 5 minutos", "ayer"; después de una semana, la fecha. */
export function formatRelative(value: string, now: number = Date.now()): string {
    let amount = Math.round((new Date(value).getTime() - now) / 60000);
    if (amount > -1) return "hace un momento";
    for (const [unit, size] of STEPS) {
        if (Math.abs(amount) < size) return RELATIVE_FORMAT.format(amount, unit);
        amount = Math.round(amount / size);
    }
    return formatDate(value);
}

/** "850 KB", "2,4 MB". */
export function formatFileSize(bytes: number): string {
    if (bytes < 1024 * 1024) return `${Math.max(1, Math.round(bytes / 1024))} KB`;
    return `${(bytes / (1024 * 1024)).toLocaleString("es", { maximumFractionDigits: 1 })} MB`;
}
