import {generateID} from "../utils/generateID";
import globalContext from "../utils/globalThis";
import type {NativelyCallback} from "./NativelyNotifications";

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

export class NativelySalesforceNotifications {
    private call(op: string, callback: Callback, data: Record<string, unknown> = {}): void {
        const id = generateID();
        const sdk = globalContext?.natively;
        if (!sdk) {
            callback({status: "FAILED", message: "Natively unavailable"});
            return;
        }
        let expired = false;
        const timer = setTimeout(() => {
            expired = true;
            delete globalContext["salesforce_response_" + id];
            callback({status: "FAILED", message: "Salesforce bridge timed out"});
        }, 35000);
        const send = () => {
            if (expired) return;
            sdk.trigger(id, 0, (result: SalesforceResult, meta: unknown) => {
                clearTimeout(timer);
                callback(result, meta);
            }, "salesforce", {op, ...data});
        };
        sdk.addObserver(send);
    }

    getStatus(callback: Callback): void { this.call("getStatus", callback); }
    getPermissionStatus(callback: Callback): void { this.getStatus(callback); }
    getDeviceId(callback: Callback): void { this.getStatus(callback); }
    getExternalId(callback: Callback): void { this.getStatus(callback); }
    requestPermission(fallbackToSettings: boolean, callback: Callback): void {
        this.call("requestPermission", callback, {fallbackToSettings});
    }
    enablePush(callback: Callback): void { this.call("enablePush", callback); }
    disablePush(callback: Callback): void { this.call("disablePush", callback); }
    setConsentGiven(granted: boolean, callback: Callback): void {
        this.call("setConsentGiven", callback, {granted});
    }
    identify(contactKey: string, callback: Callback): void {
        this.call("identify", callback, {contactKey});
    }
    setExternalId(data: {externalId: string}, callback: Callback): void {
        this.identify(data.externalId, callback);
    }
    /** Disables push until explicit login and re-subscription. SFMC retains the last Contact Key. */
    logout(callback: Callback): void { this.call("logout", callback); }
    removeExternalId(callback: Callback): void { this.logout(callback); }
    trackEvent(name: string, attributes: Record<string, string | number | boolean>, callback: Callback): void {
        this.call("trackEvent", callback, {name, attributes});
    }
    /** Trigger updates emit the natively_iam event with the current session's attributes. */
    addInAppMessageTrigger(key: string, value: string, callback: Callback): void {
        this.addInAppMessageTriggers({[key]: value}, callback);
    }
    addInAppMessageTriggers(triggers: Record<string, string>, callback: Callback): void {
        this.call("setTriggers", callback, {triggers});
    }
    removeInAppMessageTrigger(key: string, callback: Callback): void {
        this.removeInAppMessageTriggers([key], callback);
    }
    removeInAppMessageTriggers(keys: string[], callback: Callback): void {
        this.call("removeTriggers", callback, {keys});
    }
    clearInAppMessageTriggers(callback: Callback): void { this.call("clearTriggers", callback); }
    setBadgeCount(count: number, callback: Callback): void {
        this.call("badge", callback, {count});
    }
    getActiveNotificationIds(callback: Callback): void { this.call("active", callback); }
    dismissNotification(data: {notificationId: number}, callback: Callback): void {
        this.call("dismiss", callback, {notificationId: data.notificationId});
    }
}
