import type {NativelyCallback} from "./NativelyNotifications";
import {generateID} from "../utils/generateID";
import globalContext from "../utils/globalThis";

const MIN_WONDERPUSH_SDK_VERSION = 50;

type WonderPushFailure = {status: "FAILED"};
type WonderPushOperation = {status: "OK"} | WonderPushFailure;

export class NativelyWonderPushNotifications {
    /** OK means the SDK accepted the subscription request. */
    pushRegister(
        callback: NativelyCallback<WonderPushOperation>,
        fallbackToSettings = false,
    ): void {
        globalContext?.natively.trigger(
            generateID(),
            MIN_WONDERPUSH_SDK_VERSION,
            callback,
            "wonderpush_push_register",
            {fallbackToSettings},
        );
    }

    getPushSubscription(
        callback: NativelyCallback<{subscribed: boolean} | WonderPushFailure>,
    ): void {
        globalContext?.natively.trigger(
            generateID(),
            MIN_WONDERPUSH_SDK_VERSION,
            callback,
            "wonderpush_push_subscription",
        );
    }

    /** The installation ID can be null until the SDK syncs with WonderPush. */
    getInstallationId(
        callback: NativelyCallback<{installationId: string | null} | WonderPushFailure>,
    ): void {
        globalContext?.natively.trigger(
            generateID(),
            MIN_WONDERPUSH_SDK_VERSION,
            callback,
            "wonderpush_installation_id",
        );
    }

    /** Records a custom event that can trigger a WonderPush Popup. */
    trackEvent(
        type: string,
        callback: NativelyCallback<WonderPushOperation>,
        attributes?: Record<string, unknown>,
    ): void {
        globalContext?.natively.trigger(
            generateID(),
            MIN_WONDERPUSH_SDK_VERSION,
            callback,
            "wonderpush_track_event",
            attributes === undefined ? {type} : {type, attributes},
        );
    }
}
