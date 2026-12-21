function ownKeys(e, r) { var t = Object.keys(e); if (Object.getOwnPropertySymbols) { var o = Object.getOwnPropertySymbols(e); r && (o = o.filter(function (r) { return Object.getOwnPropertyDescriptor(e, r).enumerable; })), t.push.apply(t, o); } return t; }
function _objectSpread(e) { for (var r = 1; r < arguments.length; r++) { var t = null != arguments[r] ? arguments[r] : {}; r % 2 ? ownKeys(Object(t), !0).forEach(function (r) { _defineProperty(e, r, t[r]); }) : Object.getOwnPropertyDescriptors ? Object.defineProperties(e, Object.getOwnPropertyDescriptors(t)) : ownKeys(Object(t)).forEach(function (r) { Object.defineProperty(e, r, Object.getOwnPropertyDescriptor(t, r)); }); } return e; }
function _defineProperty(e, r, t) { return (r = _toPropertyKey(r)) in e ? Object.defineProperty(e, r, { value: t, enumerable: !0, configurable: !0, writable: !0 }) : e[r] = t, e; }
function _toPropertyKey(t) { var i = _toPrimitive(t, "string"); return "symbol" == typeof i ? i : i + ""; }
function _toPrimitive(t, r) { if ("object" != typeof t || !t) return t; var e = t[Symbol.toPrimitive]; if (void 0 !== e) { var i = e.call(t, r || "default"); if ("object" != typeof i) return i; throw new TypeError("@@toPrimitive must return a primitive value."); } return ("string" === r ? String : Number)(t); }
import { generateID } from "../utils/generateID.js";
import globalContext from "../utils/globalThis.js";
export class NativelySalesforceNotifications {
  call(op, callback) {
    var data = arguments.length > 2 && arguments[2] !== undefined ? arguments[2] : {};
    var id = generateID();
    var sdk = globalContext === null || globalContext === void 0 ? void 0 : globalContext.natively;
    if (!sdk) {
      callback({
        status: "FAILED",
        message: "Natively unavailable"
      });
      return;
    }
    var expired = false;
    var timer = setTimeout(() => {
      expired = true;
      delete globalContext["salesforce_response_" + id];
      callback({
        status: "FAILED",
        message: "Salesforce bridge timed out"
      });
    }, 35000);
    var send = () => {
      if (expired) return;
      sdk.trigger(id, 0, (result, meta) => {
        clearTimeout(timer);
        callback(result, meta);
      }, "salesforce", _objectSpread({
        op
      }, data));
    };
    sdk.addObserver(send);
  }
  getStatus(callback) {
    this.call("getStatus", callback);
  }
  getPermissionStatus(callback) {
    this.getStatus(callback);
  }
  getDeviceId(callback) {
    this.getStatus(callback);
  }
  getExternalId(callback) {
    this.getStatus(callback);
  }
  requestPermission(fallbackToSettings, callback) {
    this.call("requestPermission", callback, {
      fallbackToSettings
    });
  }
  enablePush(callback) {
    this.call("enablePush", callback);
  }
  disablePush(callback) {
    this.call("disablePush", callback);
  }
  setConsentGiven(granted, callback) {
    this.call("setConsentGiven", callback, {
      granted
    });
  }
  identify(contactKey, callback) {
    this.call("identify", callback, {
      contactKey
    });
  }
  setExternalId(data, callback) {
    this.identify(data.externalId, callback);
  }
  /** Disables push until explicit login and re-subscription. SFMC retains the last Contact Key. */
  logout(callback) {
    this.call("logout", callback);
  }
  removeExternalId(callback) {
    this.logout(callback);
  }
  trackEvent(name, attributes, callback) {
    this.call("trackEvent", callback, {
      name,
      attributes
    });
  }
  /** Trigger updates emit the natively_iam event with the current session's attributes. */
  addInAppMessageTrigger(key, value, callback) {
    this.addInAppMessageTriggers({
      [key]: value
    }, callback);
  }
  addInAppMessageTriggers(triggers, callback) {
    this.call("setTriggers", callback, {
      triggers
    });
  }
  removeInAppMessageTrigger(key, callback) {
    this.removeInAppMessageTriggers([key], callback);
  }
  removeInAppMessageTriggers(keys, callback) {
    this.call("removeTriggers", callback, {
      keys
    });
  }
  clearInAppMessageTriggers(callback) {
    this.call("clearTriggers", callback);
  }
  setBadgeCount(count, callback) {
    this.call("badge", callback, {
      count
    });
  }
  getActiveNotificationIds(callback) {
    this.call("active", callback);
  }
  dismissNotification(data, callback) {
    this.call("dismiss", callback, {
      notificationId: data.notificationId
    });
  }
}