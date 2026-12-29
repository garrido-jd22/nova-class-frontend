import { CircleAlert, CircleCheck, Info } from "lucide-react";

type AlertTone = "error" | "success" | "info";

const TONES: Record<AlertTone, { className: string; Icon: typeof CircleAlert }> = {
    error: {
        className:
            "border-red-200 bg-red-50 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300",
        Icon: CircleAlert,
    },
    success: {
        className:
            "border-emerald-200 bg-emerald-50 text-emerald-800 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300",
        Icon: CircleCheck,
    },
    info: {
        className: "border-primary/20 bg-primary-soft text-primary-soft-foreground",
        Icon: Info,
    },
};

/** Mensaje de error, éxito o información de un formulario o una acción. */
export default function Alert({ message, tone = "error" }: { message: string; tone?: AlertTone }) {
    const { className, Icon } = TONES[tone];
    return (
        <div
            role={tone === "error" ? "alert" : "status"}
            className={`flex items-start gap-2.5 p-3.5 rounded-xl border text-[14px] ${className}`}
        >
            <Icon aria-hidden="true" className="w-4 h-4 mt-0.5 shrink-0" />
            <p>{message}</p>
        </div>
    );
}
