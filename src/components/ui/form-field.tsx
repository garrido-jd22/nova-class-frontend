import { useId, type ComponentProps } from "react";

interface FormFieldProps extends ComponentProps<"input"> {
    label: string;
    error?: string;
    hint?: string;
}

/** Etiqueta, campo y mensaje de error accesibles en un solo componente. */
export default function FormField({ label, error, hint, id, className = "", ...props }: FormFieldProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;
    const messageId = `${inputId}-mensaje`;
    const message = error ?? hint;

    return (
        <div className={className}>
            <label htmlFor={inputId} className="block text-[14px] font-medium text-foreground mb-1.5">
                {label}
            </label>
            <input
                {...props}
                id={inputId}
                aria-invalid={error ? true : undefined}
                aria-describedby={message ? messageId : undefined}
                className={`w-full h-11 px-4 rounded-xl bg-surface text-foreground text-[15px] border outline-none transition-colors placeholder:text-muted/70 focus:border-primary focus:ring-3 focus:ring-primary/15 ${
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
