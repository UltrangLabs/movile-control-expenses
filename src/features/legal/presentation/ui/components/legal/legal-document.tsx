import { Fragment, type ReactElement } from "react";

import { parseLegalDocument } from "src/features/legal/presentation/helpers/parse-legal-document.helper";

interface LegalDocumentProps {
    readonly content: string;
}

const BOLD_REGEX = /(\*\*.+?\*\*)/;
const BOLD_MARK = "**";

export const LegalDocument = ({ content }: LegalDocumentProps): ReactElement => {
    return (
        <div className="space-y-3 break-words text-sm text-foreground-secondary">
            {parseLegalDocument(content).map(({ type, lines }) => {
                if (type === "heading") {
                    return (
                        <h3 key={lines[0]} className="pt-2 font-bold text-white">
                            {lines[0]}
                        </h3>
                    );
                }

                if (type === "list") {
                    return (
                        <ul key={lines[0]} className="list-disc space-y-2 pl-5">
                            {lines.map((line) => (
                                <li key={line}>
                                    <RichText text={line} />
                                </li>
                            ))}
                        </ul>
                    );
                }

                return (
                    <p key={lines[0]}>
                        <RichText text={lines[0]} />
                    </p>
                );
            })}
        </div>
    );
};

const RichText = ({ text }: { readonly text: string }): ReactElement => {
    return (
        <>
            {text.split(BOLD_REGEX).map((part, index) => {
                const position = `${index}-${part}`;
                const isBold = part.startsWith(BOLD_MARK);

                return isBold ? (
                    <strong key={position} className="text-white">
                        {part.replaceAll(BOLD_MARK, "")}
                    </strong>
                ) : (
                    <Fragment key={position}>{part}</Fragment>
                );
            })}
        </>
    );
};
