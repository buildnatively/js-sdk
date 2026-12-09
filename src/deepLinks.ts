export interface DeepLinkEvent {
    source: "appsflyer";
    isDeferred: boolean;
    /** The available AppsFlyer clickEvent fields. */
    data: Record<string, unknown>;
}

export type DeepLinkListener = (event: DeepLinkEvent) => void;

export class DeepLinkListeners {
    private readonly listeners = new Set<DeepLinkListener>();
    private readonly pending: DeepLinkEvent[] = [];

    add(handler: DeepLinkListener): () => void {
        if (typeof handler !== "function") {
            throw new TypeError("Deep link listener must be a function");
        }
        const listener: DeepLinkListener = event => handler(event);
        this.listeners.add(listener);
        while (this.listeners.size > 0 && this.pending.length > 0) {
            this.dispatch(this.pending.shift()!);
        }
        return () => { this.listeners.delete(listener); };
    }

    dispatch(event: DeepLinkEvent): void {
        if (this.listeners.size === 0) {
            this.pending.push(event);
            return;
        }
        for (const listener of Array.from(this.listeners)) {
            if (!this.listeners.has(listener)) continue;
            try {
                Promise.resolve(listener(event)).catch(error => {
                    console.error("[Natively] Deep link listener failed", error);
                });
            } catch (error) {
                console.error("[Natively] Deep link listener failed", error);
            }
        }
    }
}
