type BackHandler = () => void;

/** Windows open on top of the page, in the order they were opened. */
class BackHandlerStore {
    private handlers: BackHandler[] = [];

    public add(handler: BackHandler): () => void {
        this.handlers = [...this.handlers, handler];

        return () => {
            this.handlers = this.handlers.filter((currentHandler) => currentHandler !== handler);
        };
    }

    /** Closes only the window on top. Returns false when there is none. */
    public closeLast(): boolean {
        const lastHandler = this.handlers.at(-1);

        lastHandler?.();

        return lastHandler !== undefined;
    }
}

export const backHandlerStore = new BackHandlerStore();
