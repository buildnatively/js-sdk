/** A successful background location update sent to the configured webhook. */
export interface NativelyBackgroundLocationWebhookUpdate {
    latitude: number;
    longitude: number;
    identifier: string;
    /** Unix milliseconds when the app prepared or queued the update. */
    timestamp: number;
    /** Unix milliseconds of the original fix, or null for a legacy queued update. */
    captured_at: number | null;
    /** Horizontal accuracy in metres, or null if unavailable in a legacy queued update. */
    accuracy: number | null;
    error: null;
}
export declare class NativelyLocation {
    private readonly id;
    current(minAccuracyIOS: number, accuracyTypeIOS: string, priority_android: string, location_callback: Function, fallback_to_settings?: boolean): void;
    permission(location_permission_callback: Function): void;
    start(interval: number, minAccuracyIOS: number, accuracyTypeIOS: string, priority_android: string, location_callback: Function, fallback_to_settings?: boolean): void;
    stop(): void;
    /**
     * Starts native tracking. The callback reports the start result.
     * Location updates are sent to the configured webhook as
     * {@link NativelyBackgroundLocationWebhookUpdate}.
     */
    startBackground(interval?: number, minAccuracyIOS?: number, accuracyTypeIOS?: string, priority_android?: string, responseIdentifier?: string, location_bg_callback?: Function, fallback_to_settings?: boolean): void;
    statusBackground(location_bg_status_callback: Function): void;
    stopBackground(location_bg_callback: Function): void;
}
