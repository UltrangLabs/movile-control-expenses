import { type ReactElement, type ReactNode, useState } from "react";

import { WindowsModal } from "src/shared/ui/components/windows-modal";

import privacyPolicy from "src/features/legal/presentation/documents/privacy-policy.md?raw";
import termsAndConditions from "src/features/legal/presentation/documents/terms-and-conditions.md?raw";
import { LegalDocument } from "src/features/legal/presentation/ui/components/legal/legal-document";

const DOCUMENTS = [
    { id: "terms", label: "Términos", content: termsAndConditions },
    { id: "privacy", label: "Privacidad", content: privacyPolicy },
];

interface LegalDialogProps {
    readonly onClose: () => void;
    /** Actions of the window, always visible below the text. */
    readonly children: ReactNode;
}

export const LegalDialog = ({ onClose: handleClose, children }: LegalDialogProps): ReactElement => {
    const [selectedDocument, setSelectedDocument] = useState(DOCUMENTS[0]);

    return (
        <WindowsModal label="Términos y privacidad" onClose={handleClose}>
            <h2 className="text-lg font-bold text-white">Términos y privacidad</h2>
            <div className="mt-4 flex gap-2">
                {DOCUMENTS.map((document) => {
                    const isSelected = document.id === selectedDocument.id;
                    const handleDocumentClick = (): void => setSelectedDocument(document);

                    return (
                        <button
                            key={document.id}
                            type="button"
                            onClick={handleDocumentClick}
                            aria-pressed={isSelected}
                            className={`min-h-11 flex-1 rounded-xl text-sm font-semibold ${
                                isSelected ? "bg-primary text-white" : "bg-primary-muted text-foreground-secondary"
                            }`}
                        >
                            {document.label}
                        </button>
                    );
                })}
            </div>
            {/* The key returns to the top of the text when the document changes */}
            <div
                key={selectedDocument.id}
                role="region"
                aria-label={selectedDocument.label}
                tabIndex={0}
                className="mt-4 max-h-[50vh] overflow-y-auto rounded-xl bg-surface-overlay p-4"
            >
                <LegalDocument content={selectedDocument.content} />
            </div>
            {children}
        </WindowsModal>
    );
};
