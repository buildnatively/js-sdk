export type NativelyCallback<TResponse = unknown> = (response: TResponse, meta?: unknown) => void;
export type NativelyLiveUpdateTemplate = "progress" | "score" | "scoreboard" | "status" | "timer";
export interface NativelyLiveUpdateSegment {
    length: number;
    color?: string;
}
export interface NativelyLiveUpdatePoint {
    position: number;
    color?: string;
}
export interface NativelyLiveUpdatePayload {
    id: string;
    title: string;
    template?: NativelyLiveUpdateTemplate;
    subtitle?: string;
    body?: string;
    status_text?: string;
    channel_id?: string;
    channel_name?: string;
    channel_description?: string;
    progress?: number;
    max_progress?: number;
    indeterminate?: boolean;
    ongoing?: boolean;
    auto_cancel?: boolean;
    only_alert_once?: boolean;
    silent?: boolean;
    show_when?: boolean;
    when_epoch_ms?: number;
    uses_chronometer?: boolean;
    chronometer_count_down?: boolean;
    short_critical_text?: string;
    styled_by_progress?: boolean;
    segments?: NativelyLiveUpdateSegment[];
    points?: NativelyLiveUpdatePoint[];
    url?: string;
    activity_tag?: string;
    ios_enable_remote_updates?: boolean;
    stale_in_seconds?: number;
    progress_label?: string;
    home_label?: string;
    away_label?: string;
    home_score?: number;
    away_score?: number;
    period?: string;
    clock?: string;
    started_at_epoch_ms?: number;
    home_logo_url?: string;
    away_logo_url?: string;
    teamAName?: string;
    teamBName?: string;
    teamAScore?: number;
    teamBScore?: number;
    teamAImageUrl?: string;
    teamBImageUrl?: string;
    color?: string;
    disable_gradient?: boolean;
}
export interface NativelyLiveUpdateLifecycleResponse {
    status: "SUCCESS" | "FAILED";
    id?: string;
    message?: string;
}
export interface NativelyLiveUpdatePermissionResponse {
    status: "SUCCESS" | "PERMISSION_NOT_ALLOWED";
    notifications_enabled: boolean;
    promoted_supported: boolean;
    promoted_enabled: boolean;
    activities_supported: boolean;
    activities_enabled: boolean;
    opened_settings: boolean;
}
type PushResult = {
    status: "SUCCESS" | "FAILED";
    message?: string;
};
export declare class NativelyNotifications {
    private readonly id;
    /**
     * Unsubscribes this device from OneSignal push without changing OS permission.
     * SUCCESS acknowledges the SDK call; server sync and in-flight delivery may follow.
     * Requires native SDK version 48 or later and an active OneSignal SDK.
     */
    disablePush(callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    /**
     * Resubscribes this device to OneSignal push. May request OS permission.
     * SUCCESS acknowledges the SDK call, not permission approval or server sync.
     * Requires native SDK version 48 or later and an active OneSignal SDK.
     */
    enablePush(callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    setConsentGiven(granted: boolean, callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        granted?: boolean;
    }>): void;
    addInAppMessageTrigger(key: string, value: string, callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    addInAppMessageTriggers(triggers: Record<string, string>, callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    removeInAppMessageTrigger(key: string, callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    removeInAppMessageTriggers(keys: string[], callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    clearInAppMessageTriggers(callback: NativelyCallback<{
        status: "SUCCESS" | "FAILED";
        message?: string;
    }>): void;
    getOneSignalId(onesignal_playerid_callback: NativelyCallback): void;
    requestPermission(fallbackToSettings: boolean, push_register_callback: NativelyCallback): void;
    getPermissionStatus(push_permission_callback: NativelyCallback): void;
    getExternalId(callback: NativelyCallback): void;
    /** JWT must be issued by your server. Success acknowledges local dispatch only. */
    setExternalId(data: {
        externalId?: string;
        jwt?: string;
    }, callback: NativelyCallback): void;
    /** Register once before login. Fetch a fresh JWT for the current session on invalidation. */
    onUserJwtInvalidated(callback: NativelyCallback<{
        externalId: string;
    } | {
        status: "FAILED";
    }>): void;
    updateUserJwt(data: {
        externalId: string;
        jwt: string;
    }, callback: NativelyCallback<PushResult>): void;
    /** iOS only. Use the absolute unread count after read and on app resume. */
    setBadgeCount(count: number, callback: NativelyCallback<PushResult>): void;
    /** Android only. Bridge 52+ also returns individual OneSignal pushes with their UUIDs. */
    getActiveNotifications(callback: NativelyCallback<PushResult & {
        notificationIds?: number[];
        notifications?: Array<{
            id: number;
            extras: {
                "android.title": string | null;
                "android.text": string | null;
                "natively.onesignal.uuid": string;
            };
        }>;
    }>): void;
    /** @deprecated Use getActiveNotifications instead. */
    getActiveNotificationIds(callback: NativelyCallback<PushResult & {
        notificationIds?: number[];
    }>): void;
    /** Android only. Use the integer Android notification ID, not a OneSignal UUID. */
    dismissNotification(data: {
        notificationId: number;
    }, callback: NativelyCallback<PushResult>): void;
    /** Android only. matched indicates whether removal was requested for a unique active push. */
    dismissNotificationByOneSignalId(data: {
        oneSignalNotificationId: string;
    }, callback: NativelyCallback<PushResult & {
        matched?: boolean;
    }>): void;
    removeExternalId(callback: NativelyCallback): void;
    requestLiveUpdatePermission(callback: NativelyCallback<NativelyLiveUpdatePermissionResponse>): void;
    setupLiveUpdate(data: NativelyLiveUpdatePayload, callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>): void;
    startLiveUpdate(data: NativelyLiveUpdatePayload, callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>): void;
    updateLiveUpdate(data: NativelyLiveUpdatePayload, callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>): void;
    endLiveUpdate(data: Pick<NativelyLiveUpdatePayload, "id" | "title"> & Partial<NativelyLiveUpdatePayload>, callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>): void;
}
export {};
