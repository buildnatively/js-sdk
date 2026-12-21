import {generateID} from "../utils/generateID";
import globalContext from "../utils/globalThis";

export type NativelyCallback<TResponse = unknown> = (
    response: TResponse,
    meta?: unknown,
) => void;

export type NativelyLiveUpdateTemplate =
    | "progress"
    | "score"
    | "scoreboard"
    | "status"
    | "timer";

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

type PushResult = {status: "SUCCESS" | "FAILED"; message?: string};
const pushSyncVersion = 51;

export class NativelyNotifications {
    private readonly id: string = generateID();

    /**
     * Unsubscribes this device from OneSignal push without changing OS permission.
     * SUCCESS acknowledges the SDK call; server sync and in-flight delivery may follow.
     * Requires native SDK version 48 or later and an active OneSignal SDK.
     */
    disablePush(callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 48, callback, "onesignal_push_disable", {});
    }

    /**
     * Resubscribes this device to OneSignal push. May request OS permission.
     * SUCCESS acknowledges the SDK call, not permission approval or server sync.
     * Requires native SDK version 48 or later and an active OneSignal SDK.
     */
    enablePush(callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 48, callback, "onesignal_push_enable", {});
    }

    setConsentGiven(
        granted: boolean,
        callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; granted?: boolean}>,
    ): void {
        globalContext?.natively.trigger(
            this.id,
            47,
            callback,
            "onesignal_consent",
            {granted},
        );
    }

    addInAppMessageTrigger(key: string, value: string, callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 46, callback, "onesignal_iam_add_trigger", {key, value});
    }

    addInAppMessageTriggers(triggers: Record<string, string>, callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 46, callback, "onesignal_iam_add_triggers", {triggers});
    }

    removeInAppMessageTrigger(key: string, callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 46, callback, "onesignal_iam_remove_trigger", {key});
    }

    removeInAppMessageTriggers(keys: string[], callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 46, callback, "onesignal_iam_remove_triggers", {keys});
    }

    clearInAppMessageTriggers(callback: NativelyCallback<{status: "SUCCESS" | "FAILED"; message?: string}>): void {
        globalContext?.natively.trigger(this.id, 46, callback, "onesignal_iam_clear_triggers", {});
    }

    getOneSignalId(onesignal_playerid_callback: NativelyCallback): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            onesignal_playerid_callback,
            "onesignal_playerid",
        );
    }

    requestPermission(
        fallbackToSettings: boolean,
        push_register_callback: NativelyCallback,
    ): void {
        globalContext?.natively.trigger(this.id, 0, push_register_callback, "push_register", {
            fallbackToSettings,
        });
    }

    getPermissionStatus(push_permission_callback: NativelyCallback): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            push_permission_callback,
            "push_permission",
        );
    }

    getExternalId(callback: NativelyCallback): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "onesignal_externalid"
        );
    }

    /** JWT must be issued by your server. Success acknowledges local dispatch only. */
    setExternalId(data: { externalId?: string; jwt?: string }, callback: NativelyCallback): void {
        const verified = Object.prototype.hasOwnProperty.call(data, "jwt");
        if (verified && !data.jwt?.trim()) {
            callback({status: "FAILED", message: "Missing JWT"});
            return;
        }
        globalContext?.natively.trigger(generateID(), verified ? pushSyncVersion : 0, callback,
            verified ? "onesignal_login_jwt" : "onesignal_setexternalid", {...data});
    }

    /** Register once before login. Fetch a fresh JWT for the current session on invalidation. */
    onUserJwtInvalidated(callback: NativelyCallback<{externalId: string} | {status: "FAILED"}>): void {
        globalContext?.natively.trigger(this.id, pushSyncVersion, callback, "onesignal_observe_jwt", {}, true);
    }

    updateUserJwt(data: {externalId: string; jwt: string}, callback: NativelyCallback<PushResult>): void {
        globalContext?.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_refresh_jwt", {...data});
    }

    /** iOS only. Use the absolute unread count after read and on app resume. */
    setBadgeCount(count: number, callback: NativelyCallback<PushResult>): void {
        globalContext?.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_badge", {count});
    }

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
    }>): void {
        globalContext?.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_active_ids", {});
    }

    /** @deprecated Use getActiveNotifications instead. */
    getActiveNotificationIds(callback: NativelyCallback<PushResult & {notificationIds?: number[]}>): void {
        this.getActiveNotifications(callback);
    }

    /** Android only. Use the integer Android notification ID, not a OneSignal UUID. */
    dismissNotification(data: {notificationId: number}, callback: NativelyCallback<PushResult>): void {
        globalContext?.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_dismiss", {...data});
    }

    /** Android only. matched indicates whether removal was requested for a unique active push. */
    dismissNotificationByOneSignalId(
        data: {oneSignalNotificationId: string},
        callback: NativelyCallback<PushResult & {matched?: boolean}>,
    ): void {
        const uuid = data?.oneSignalNotificationId;
        if (typeof uuid !== "string" || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(uuid)) {
            callback({status: "FAILED", message: "Invalid OneSignal notification UUID"});
            return;
        }
        globalContext?.natively.trigger(generateID(), 52, callback, "onesignal_dismiss_by_uuid", {
            oneSignalNotificationId: uuid,
        });
    }

    removeExternalId(callback: NativelyCallback): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "onesignal_removeexternalid"
        );
    }

    requestLiveUpdatePermission(
        callback: NativelyCallback<NativelyLiveUpdatePermissionResponse>,
    ): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "live_update_permission",
        );
    }

    setupLiveUpdate(
        data: NativelyLiveUpdatePayload,
        callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>,
    ): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "live_update_setup",
            data,
        );
    }

    startLiveUpdate(
        data: NativelyLiveUpdatePayload,
        callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>,
    ): void {
        this.setupLiveUpdate(data, callback);
    }

    updateLiveUpdate(
        data: NativelyLiveUpdatePayload,
        callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>,
    ): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "live_update_update",
            data,
        );
    }

    endLiveUpdate(
        data: Pick<NativelyLiveUpdatePayload, "id" | "title"> & Partial<NativelyLiveUpdatePayload>,
        callback: NativelyCallback<NativelyLiveUpdateLifecycleResponse>,
    ): void {
        globalContext?.natively.trigger(
            this.id,
            0,
            callback,
            "live_update_end",
            data,
        );
    }
}
