import type { ReactElement } from "react";

import { currencyFormatHelper } from "src/core/adapters/format/di/format.dependencies";

import type { CategoryReportItem } from "src/features/reports/presentation/hooks/logic/reports/use-category-report.hook";

const CHART = {
    viewBox: "0 0 100 100",
    center: 50,
    radius: 42,
    strokeWidth: 13,
    /** Space between segments, as a part of the circle. */
    gap: 0.007,
    minimumShare: 0.004,
    dimmedOpacity: 0.3,
} as const;

interface CategoryDonutChartProps {
    readonly items: CategoryReportItem[];
    readonly total: number;
    readonly selectedId: string | null;
    readonly onSelect: (categoryId: string) => void;
}

/** The list next to it has the same data as text and works with a keyboard, so the drawing is hidden from screen readers. */
export const CategoryDonutChart = (props: CategoryDonutChartProps): ReactElement => {
    const { items, total, selectedId, onSelect } = props;
    const selectedItem = items.find(({ id }) => id === selectedId);
    const gap = items.length > 1 ? CHART.gap : 0;

    return (
        <div aria-hidden="true" className="relative mx-auto aspect-square w-full max-w-60">
            <svg viewBox={CHART.viewBox} className="h-full w-full -rotate-90">
                {items.map(({ id, color, share }, index) => {
                    const start = items.slice(0, index).reduce((sum, item) => sum + item.share, 0);
                    const isDimmed = selectedItem !== undefined && selectedItem.id !== id;
                    const handleSegmentClick = (): void => onSelect(id);

                    return (
                        <circle
                            key={id}
                            cx={CHART.center}
                            cy={CHART.center}
                            r={CHART.radius}
                            fill="none"
                            stroke={color}
                            strokeWidth={CHART.strokeWidth}
                            pathLength={1}
                            strokeDasharray={`${Math.max(share - gap, CHART.minimumShare)} 1`}
                            strokeDashoffset={-start}
                            opacity={isDimmed ? CHART.dimmedOpacity : 1}
                            pointerEvents="visibleStroke"
                            onClick={handleSegmentClick}
                            className="cursor-pointer transition-opacity"
                        />
                    );
                })}
            </svg>
            <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center px-10 text-center">
                <span className="w-full truncate text-xs text-foreground-muted">{selectedItem?.name ?? "Total del mes"}</span>
                <span className="text-lg font-bold text-white">{currencyFormatHelper(selectedItem?.total ?? total)}</span>
            </div>
        </div>
    );
};
