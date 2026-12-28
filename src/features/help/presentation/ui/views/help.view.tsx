import type { ReactElement } from "react";
import { ChevronDown } from "lucide-react";

import { ICON_SIZES } from "src/shared/constants/theme.constant";
import { SubPageHeader } from "src/shared/ui/components/sub-page-header";

import { HELP_TOPICS } from "src/features/help/presentation/constants/questions.constant";

export const HelpView = (): ReactElement => {
    return (
        <div className="mx-auto flex w-full max-w-2xl flex-col gap-6 p-4 pb-10 animate-slide-up md:p-8">
            <SubPageHeader title="Ayuda" />
            {HELP_TOPICS.map(({ title, questions }) => (
                <section key={title}>
                    <h3 className="mb-3 font-bold text-white">{title}</h3>
                    <div className="flex flex-col gap-2">
                        {questions.map(({ question, answer }) => (
                            <details key={question} className="group rounded-2xl border border-border bg-surface">
                                <summary className="flex min-h-14 cursor-pointer list-none items-center justify-between gap-3 px-4 py-3 text-sm font-semibold text-white">
                                    {question}
                                    <ChevronDown
                                        size={ICON_SIZES.medium}
                                        aria-hidden="true"
                                        className="flex-shrink-0 text-primary-light transition-transform group-open:rotate-180"
                                    />
                                </summary>
                                <p className="px-4 pb-4 text-sm text-foreground-secondary">{answer}</p>
                            </details>
                        ))}
                    </div>
                </section>
            ))}
        </div>
    );
};
