type NotificationListener = () => void;

class NotificationStore {
    private message: string | null = null;
    private readonly listeners = new Set<NotificationListener>();

    public readonly getSnapshot = (): string | null => this.message;

    public readonly subscribe = (listener: NotificationListener): (() => void) => {
        this.listeners.add(listener);

        return () => {
            this.listeners.delete(listener);
        };
    };

    public show(message: string): void {
        this.update(message);
    }

    public dismiss(): void {
        this.update(null);
    }

    private update(message: string | null): void {
        this.message = message;
        this.listeners.forEach((listener) => listener());
    }
}

export const notificationStore = new NotificationStore();
