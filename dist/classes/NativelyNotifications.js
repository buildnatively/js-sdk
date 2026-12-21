function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import { generateID } from "../utils/generateID.js";
import globalContext from "../utils/globalThis.js";
var pushSyncVersion = 51;
export class NativelyNotifications {
  constructor() {
    _defineProperty(this, "id", generateID());
  }
  /**
   * Unsubscribes this device from OneSignal push without changing OS permission.
   * SUCCESS acknowledges the SDK call; server sync and in-flight delivery may follow.
   * Requires native SDK version 48 or later and an active OneSignal SDK.
   */
  disablePush(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 48, callback, "onesignal_push_disable", {});
  }

  /**
   * Resubscribes this device to OneSignal push. May request OS permission.
   * SUCCESS acknowledges the SDK call, not permission approval or server sync.
   * Requires native SDK version 48 or later and an active OneSignal SDK.
   */
  enablePush(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 48, callback, "onesignal_push_enable", {});
  }
  setConsentGiven(granted, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 47, callback, "onesignal_consent", {
      granted
    });
  }
  addInAppMessageTrigger(key, value, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 46, callback, "onesignal_iam_add_trigger", {
      key,
      value
    });
  }
  addInAppMessageTriggers(triggers, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 46, callback, "onesignal_iam_add_triggers", {
      triggers
    });
  }
  removeInAppMessageTrigger(key, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 46, callback, "onesignal_iam_remove_trigger", {
      key
    });
  }
  removeInAppMessageTriggers(keys, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 46, callback, "onesignal_iam_remove_triggers", {
      keys
    });
  }
  clearInAppMessageTriggers(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 46, callback, "onesignal_iam_clear_triggers", {});
  }
  getOneSignalId(onesignal_playerid_callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, onesignal_playerid_callback, "onesignal_playerid");
  }
  requestPermission(fallbackToSettings, push_register_callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, push_register_callback, "push_register", {
      fallbackToSettings
    });
  }
  getPermissionStatus(push_permission_callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, push_permission_callback, "push_permission");
  }
  getExternalId(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "onesignal_externalid");
  }

  /** JWT must be issued by your server. Success acknowledges local dispatch only. */
  setExternalId(data, callback) {
    var _data$jwt;
    var verified = Object.prototype.hasOwnProperty.call(data, "jwt");
    if (verified && !((_data$jwt = data.jwt) !== null && _data$jwt !== void 0 && _data$jwt.trim())) {
      callback({
        status: "FAILED",
        message: "Missing JWT"
      });
      return;
    }
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), verified ? pushSyncVersion : 0, callback, verified ? "onesignal_login_jwt" : "onesignal_setexternalid", _objectSpread({}, data));
  }

  /** Register once before login. Fetch a fresh JWT for the current session on invalidation. */
  onUserJwtInvalidated(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, pushSyncVersion, callback, "onesignal_observe_jwt", {}, true);
  }
  updateUserJwt(data, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_refresh_jwt", _objectSpread({}, data));
  }

  /** iOS only. Use the absolute unread count after read and on app resume. */
  setBadgeCount(count, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_badge", {
      count
    });
  }

  /** Android only. Bridge 52+ also returns individual OneSignal pushes with their UUIDs. */
  getActiveNotifications(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_active_ids", {});
  }

  /** @deprecated Use getActiveNotifications instead. */
  getActiveNotificationIds(callback) {
    this.getActiveNotifications(callback);
  }

  /** Android only. Use the integer Android notification ID, not a OneSignal UUID. */
  dismissNotification(data, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), pushSyncVersion, callback, "onesignal_dismiss", _objectSpread({}, data));
  }

  /** Android only. matched indicates whether removal was requested for a unique active push. */
  dismissNotificationByOneSignalId(data, callback) {
    var uuid = data === null || data === void 0 ? void 0 : data.oneSignalNotificationId;
    if (typeof uuid !== "string" || !/^[0-9a-f]{8}-(?:[0-9a-f]{4}-){3}[0-9a-f]{12}$/i.test(uuid)) {
      callback({
        status: "FAILED",
        message: "Invalid OneSignal notification UUID"
      });
      return;
    }
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), 52, callback, "onesignal_dismiss_by_uuid", {
      oneSignalNotificationId: uuid
    });
  }
  removeExternalId(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "onesignal_removeexternalid");
  }
  requestLiveUpdatePermission(callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "live_update_permission");
  }
  setupLiveUpdate(data, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "live_update_setup", data);
  }
  startLiveUpdate(data, callback) {
    this.setupLiveUpdate(data, callback);
  }
  updateLiveUpdate(data, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "live_update_update", data);
  }
  endLiveUpdate(data, callback) {
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(this.id, 0, callback, "live_update_end", data);
  }
}