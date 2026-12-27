import type { ReactElement, ReactNode } from "react";

interface GridOption<TValue> {
    readonly value: TValue;
    /** Name read by assistive technology, since the option only shows an image or a color. */
    readonly label: string;
    readonly content: ReactNode;
}

interface OptionGridProps<TValue> {
    readonly label: string;
    readonly options: GridOption<TValue>[];
    readonly selectedValue: string;
    readonly onSelect: (value: TValue) => void;
}

export const OptionGrid = <TValue extends string>(props: OptionGridProps<TValue>): ReactElement => {
    const { label, options, selectedValue, onSelect } = props;

    return (
        <div>
            <p className="mb-2 text-xs font-medium text-foreground-muted">{label}</p>
            <div role="group" aria-label={label} className="grid grid-cols-4 gap-3">
                {options.map((option) => {
                    const isSelected = option.value === selectedValue;
                    const handleOptionClick = (): void => onSelect(option.value);

                    return (
                        <button
                            key={option.label}
                            type="button"
                            onClick={handleOptionClick}
                            aria-label={option.label}
                            aria-pressed={isSelected}
                            className={`flex h-14 items-center justify-center rounded-2xl border-2 bg-surface text-2xl transition-colors ${
                                isSelected ? "border-primary-light" : "border-transparent"
                            }`}
                        >
                            {option.content}
                        </button>
                    );
                })}
            </div>
        </div>
    );
};
