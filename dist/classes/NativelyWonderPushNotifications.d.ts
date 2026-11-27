import type { NativelyCallback } from "./NativelyNotifications";
type WonderPushFailure = {
    status: "FAILED";
};
type WonderPushOperation = {
    status: "OK";
} | WonderPushFailure;
export declare class NativelyWonderPushNotifications {
    /** OK means the SDK accepted the subscription request. */
    pushRegister(callback: NativelyCallback<WonderPushOperation>, fallbackToSettings?: boolean): void;
    getPushSubscription(callback: NativelyCallback<{
        subscribed: boolean;
    } | WonderPushFailure>): void;
    /** The installation ID can be null until the SDK syncs with WonderPush. */
    getInstallationId(callback: NativelyCallback<{
        installationId: string | null;
    } | WonderPushFailure>): void;
    /** Records a custom event that can trigger a WonderPush Popup. */
    trackEvent(type: string, callback: NativelyCallback<WonderPushOperation>, attributes?: Record<string, unknown>): void;
}
export {};
