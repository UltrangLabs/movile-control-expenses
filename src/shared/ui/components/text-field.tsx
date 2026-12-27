import type { ChangeEvent, ReactElement } from "react";

interface TextFieldProps {
    readonly id: string;
    readonly label: string;
    readonly value: string;
    readonly placeholder: string;
    /** Use "decimal" to open the numeric keypad of the phone. */
    readonly inputMode?: "text" | "decimal";
    readonly onChange: (event: ChangeEvent<HTMLInputElement>) => void;
}

export const TextField = (props: TextFieldProps): ReactElement => {
    const { id, label, value, placeholder, inputMode = "text", onChange: handleChange } = props;

    return (
        <div>
            <label htmlFor={id} className="mb-2 block text-xs font-medium text-foreground-muted">
                {label}
            </label>
            <input
                id={id}
                type="text"
                inputMode={inputMode}
                value={value}
                onChange={handleChange}
                placeholder={placeholder}
                autoComplete="off"
                className="w-full rounded-2xl border border-border-strong bg-surface p-4 text-base text-white outline-none placeholder:text-foreground-muted focus:border-primary-light"
            />
        </div>
    );
};
