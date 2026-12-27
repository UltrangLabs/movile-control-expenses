import type { ReactElement } from "react";

interface Option<TValue> {
    readonly value: TValue;
    readonly label: string;
}

interface OptionGroupProps<TValue> {
    readonly label: string;
    readonly options: Option<TValue>[];
    readonly selectedValue: TValue;
    readonly onSelect: (value: TValue) => void;
}

export const OptionGroup = <TValue,>(props: OptionGroupProps<TValue>): ReactElement => {
    const { label, options, selectedValue, onSelect } = props;

    return (
        <div role="group" aria-label={label} className="flex gap-1 rounded-2xl bg-surface-overlay p-1">
            {options.map((option) => {
                const isSelected = option.value === selectedValue;
                const handleOptionClick = (): void => onSelect(option.value);

                return (
                    <button
                        key={option.label}
                        type="button"
                        onClick={handleOptionClick}
                        aria-pressed={isSelected}
                        className={`min-h-11 flex-1 rounded-xl px-2 text-sm font-semibold transition-colors ${
                            isSelected ? "bg-primary text-white" : "text-foreground-muted"
                        }`}
                    >
                        {option.label}
                    </button>
                );
            })}
        </div>
    );
};
