import { generateID } from "../utils/generateID.js";
import globalContext from "../utils/globalThis.js";
var MIN_WONDERPUSH_SDK_VERSION = 50;
export class NativelyWonderPushNotifications {
  /** OK means the SDK accepted the subscription request. */
  pushRegister(callback) {
    var fallbackToSettings = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : false;
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_push_register", {
      fallbackToSettings
    });
  }
  getPushSubscription(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_push_subscription");
  }

  /** The installation ID can be null until the SDK syncs with WonderPush. */
  getInstallationId(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_installation_id");
  }

  /** Associates the installation with a user ID from your app. */
  setUserId(userId, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_set_user_id", {
      userId
    });
  }

  /** Returns to the anonymous installation when the user signs out. */
  unsetUserId(callback) {
    this.setUserId(null, callback);
  }
  getUserId(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_get_user_id");
  }

  /** Records a custom event that can trigger a WonderPush Popup. */
  trackEvent(type, callback, attributes) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), MIN_WONDERPUSH_SDK_VERSION, callback, "wonderpush_track_event", attributes === undefined ? {
      type
    } : {
      type,
      attributes
    });
  }
}