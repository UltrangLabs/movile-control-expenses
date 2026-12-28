import type { ReactElement } from "react";
import { Link } from "react-router-dom";

import { dateFormatHelper } from "src/core/adapters/format/di/format.dependencies";
import { APP_PATHS } from "src/core/common/presentation/routes/routes";

import { ProgressBar } from "src/shared/ui/components/progress-bar";

import type { NotificationEntity } from "src/features/notifications/core/domain/entities/notification.entity";

import { BUDGET_STATUS_COLORS } from "src/features/transactions/presentation/constants/budget-status.constant";
import { getBudgetMessage } from "src/features/transactions/presentation/helpers/budget-message.helper";

interface NotificationItemProps {
    readonly notification: NotificationEntity;
    readonly isUnread: boolean;
    readonly onSelect: () => void;
}

export const NotificationItem = (props: NotificationItemProps): ReactElement => {
    const { notification, isUnread, onSelect: handleSelect } = props;
    const { name, date, progress } = notification;

    return (
        <li>
            <Link
                to={APP_PATHS.BUDGETS}
                onClick={handleSelect}
                className="flex flex-col gap-1.5 rounded-xl bg-background p-3 text-sm text-white"
            >
                <span className="flex justify-between gap-2 font-semibold">
                    <span className="truncate">{name}</span>
                    <span className="tabular-nums">{progress.percentage}%</span>
                </span>
                <ProgressBar percentage={progress.percentage} color={BUDGET_STATUS_COLORS[progress.status]} />
                <span>{getBudgetMessage(progress)}</span>
                <span className="flex justify-between gap-2 text-xs text-foreground-secondary">
                    {dateFormatHelper(date)}
                    {isUnread && <span className="font-bold text-white">Nueva</span>}
                </span>
            </Link>
        </li>
    );
};
