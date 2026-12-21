import type { NativelyCallback } from "./NativelyNotifications";
export interface SalesforceResult {
    status: "SUCCESS" | "FAILED";
    message?: string;
    deviceId?: string | null;
    contactKey?: string | null;
    pushEnabled?: boolean;
    analyticsEnabled?: boolean;
    permission?: string;
    notificationIds?: number[];
}
type Callback = NativelyCallback<SalesforceResult>;
export declare class NativelySalesforceNotifications {
    private call;
    getStatus(callback: Callback): void;
    getPermissionStatus(callback: Callback): void;
    getDeviceId(callback: Callback): void;
    getExternalId(callback: Callback): void;
    requestPermission(fallbackToSettings: boolean, callback: Callback): void;
    enablePush(callback: Callback): void;
    disablePush(callback: Callback): void;
    setConsentGiven(granted: boolean, callback: Callback): void;
    identify(contactKey: string, callback: Callback): void;
    setExternalId(data: {
        externalId: string;
    }, callback: Callback): void;
    /** Disables push until explicit login and re-subscription. SFMC retains the last Contact Key. */
    logout(callback: Callback): void;
    removeExternalId(callback: Callback): void;
    trackEvent(name: string, attributes: Record<string, string | number | boolean>, callback: Callback): void;
    /** Trigger updates emit the natively_iam event with the current session's attributes. */
    addInAppMessageTrigger(key: string, value: string, callback: Callback): void;
    addInAppMessageTriggers(triggers: Record<string, string>, callback: Callback): void;
    removeInAppMessageTrigger(key: string, callback: Callback): void;
    removeInAppMessageTriggers(keys: string[], callback: Callback): void;
    clearInAppMessageTriggers(callback: Callback): void;
    setBadgeCount(count: number, callback: Callback): void;
    getActiveNotificationIds(callback: Callback): void;
    dismissNotification(data: {
        notificationId: number;
    }, callback: Callback): void;
}
export {};
