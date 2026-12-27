import type { ReactElement } from "react";

import type { CategoryIcon } from "src/features/transactions/core/domain/enums/category-icon.enum";

import { CATEGORY_ICONS } from "src/features/transactions/presentation/constants/category-icons.constant";

interface CategoryIconImageProps {
    readonly icon: CategoryIcon;
}

/** Decorative: the category name must always be next to it. Its size follows the font size. */
export const CategoryIconImage = ({ icon }: CategoryIconImageProps): ReactElement => {
    const { emoji, image } = CATEGORY_ICONS[icon];

    if (image) {
        return <img src={image} alt="" className="h-[1.4em] w-[1.4em]" />;
    }

    return <span aria-hidden="true">{emoji}</span>;
};
