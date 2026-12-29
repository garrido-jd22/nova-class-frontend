import { useId, type ComponentProps } from "react";

interface FormTextareaProps extends ComponentProps<"textarea"> {
    label: string;
    error?: string;
    hint?: string;
}

/** Área de texto con etiqueta y mensaje accesibles (misma apariencia que <FormField>). */
export default function FormTextarea({ label, error, hint, id, className = "", rows = 4, ...props }: FormTextareaProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-mensaje`;
    const message = error ?? hint;

    return (
        <div className={className}>
            <label htmlFor={inputId} className="block text-[14px] font-medium text-foreground mb-1.5">
                {label}
            </label>
            <textarea
                {...props}
                id={inputId}
                rows={rows}
                aria-invalid={error ? true : undefined}
                aria-describedby={message ? messageId : undefined}
                className={`w-full px-4 py-3 rounded-xl bg-surface text-foreground text-[15px] leading-relaxed border outline-none transition-colors resize-y placeholder:text-muted/70 focus:border-primary focus:ring-3 focus:ring-primary/15 ${
                    error ? "border-red-500" : "border-border"
                }`}
            />
            {message && (
                <p id={messageId} className={`mt-1.5 text-[13px] ${error ? "text-red-600 dark:text-red-400" : "text-muted"}`}>
                    {message}
                </p>
            )}
        </div>
    );
}
