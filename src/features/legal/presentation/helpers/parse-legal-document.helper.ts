export interface LegalBlock {
    readonly type: "heading" | "paragraph" | "list";
    /** A list has one line per item. */
    readonly lines: string[];
}

const HEADING_REGEX = /^\*\*(\d+\. .+)\*\*$/;
const LIST_MARK = "- ";

/** Reads only the Markdown that the legal documents use. The title is left out: the window shows it. */
export const parseLegalDocument = (content: string): LegalBlock[] => {
    return content
        .split(/\n\s*\n/)
        .map((block) => block.trim())
        .filter((block) => block && !block.startsWith("# "))
        .map((block): LegalBlock => {
            const heading = HEADING_REGEX.exec(block);

            if (heading) {
                return { type: "heading", lines: [heading[1]] };
            }

            if (block.startsWith(LIST_MARK)) {
                return { type: "list", lines: block.split("\n").map((line) => line.slice(LIST_MARK.length)) };
            }

            return { type: "paragraph", lines: [block] };
        });
};
