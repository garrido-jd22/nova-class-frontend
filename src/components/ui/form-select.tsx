import { useId, type ComponentProps } from "react";

interface FormSelectProps extends ComponentProps<"select"> {
    label: string;
    options: readonly { value: string; label: string }[];
    hint?: string;
}

/** Lista desplegable con etiqueta (misma apariencia que <FormField>). */
export default function FormSelect({ label, options, hint, id, className = "", ...props }: FormSelectProps) {
    const generatedId = useId();
    const inputId = id ?? generatedId;

    return (
        <div className={className}>
            <label htmlFor={inputId} className="block text-[14px] font-medium text-foreground mb-1.5">
                {label}
            </label>
            <select
                {...props}
                id={inputId}
                aria-describedby={hint ? `${inputId}-mensaje` : undefined}
                className="w-full h-11 px-3.5 rounded-xl bg-surface text-foreground text-[15px] border border-border outline-none focus:border-primary focus:ring-3 focus:ring-primary/15 cursor-pointer"
            >
                {options.map((option) => (
                    <option key={option.value} value={option.value}>
                        {option.label}
                    </option>
                ))}
            </select>
            {hint && (
                <p id={`${inputId}-mensaje`} className="mt-1.5 text-[13px] text-muted">
                    {hint}
                </p>
            )}
        </div>
    );
}
