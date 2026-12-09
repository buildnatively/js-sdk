export interface DeepLinkEvent {
    source: "appsflyer";
    isDeferred: boolean;
    /** The available AppsFlyer clickEvent fields. */
    data: Record<string, unknown>;
}
export type DeepLinkListener = (event: DeepLinkEvent) => void;
export declare class DeepLinkListeners {
    private readonly listeners;
    private readonly pending;
    add(handler: DeepLinkListener): () => void;
    dispatch(event: DeepLinkEvent): void;
}
