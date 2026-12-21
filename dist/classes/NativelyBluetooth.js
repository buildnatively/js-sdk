import { generateID } from "../utils/generateID.js";
import globalContext from "../utils/globalThis.js";

/** Value encoding for read/write/subscribe. Hex accepts `0a1b`, `0A 1B` and `0a:1b`. */

/**
 * Generic Bluetooth Low Energy (GATT) API.
 * Every failure responds with `{status: "FAILED", message}`.
 * Device IDs are MAC addresses on Android and UUIDs on iOS.
 *
 * To get a response from a device, subscribe first, then write the command.
 *
 * const ble = new NativelyBluetooth();
 * ble.scan((r) => console.log(r.devices), {services: ["180d"]});
 * ble.connect(id, (r) => {
 *   if (r.state === "disconnected") return; // unexpected drop, reported later
 *   ble.subscribe(id, svc, chr, (r) => r.value && console.log(r.value));
 * });
 */
export class NativelyBluetooth {
  // Each call gets its own response id: connect/subscribe keep their callback alive,
  // and concurrent calls (e.g. two subscriptions) must not overwrite each other.
  trigger(method, callback, params) {
    var keepCallback = arguments.length > 3 && arguments[3] !== undefined ? arguments[3] : false;
    globalContext === null || globalContext === void 0 || globalContext.natively.trigger(generateID(), 50, callback, method, params, keepCallback);
  }

  /**
   * Scans for nearby devices.
   * @callback response `{status, devices: [{id, name, rssi, is_paired, service_uuids}]}`
   * @param options.timeout seconds, 1–60, default 5
   */
  scan(callback) {
    var options = arguments.length > 1 && arguments[1] !== undefined ? arguments[1] : {};
    this.trigger("bluetooth_scan", callback, {
      services: options.services,
      name_prefix: options.namePrefix,
      timeout: options.timeout
    });
  }

  /**
   * Connects to a device.
   * @callback response `{status, mtu}`; later, on an unexpected drop, `{state: "disconnected", message}`
   * @param timeout seconds, default 10
   */
  connect(deviceId, callback, timeout) {
    this.trigger("bluetooth_connect", callback, {
      device_id: deviceId,
      timeout
    }, true);
  }

  /** @callback response `{status}` */
  disconnect(deviceId, callback) {
    this.trigger("bluetooth_disconnect", callback, {
      device_id: deviceId
    });
  }

  /** @callback response `{status, is_connected, is_paired}`; `is_paired` can be null on iOS */
  connectionState(deviceId, callback) {
    this.trigger("bluetooth_connection_state", callback, {
      device_id: deviceId
    });
  }

  /**
   * Lists devices connected to the phone by any app, plus the ones connected through this SDK.
   * On iOS the system list only includes devices with standard 18XX services.
   * @callback response `{status, devices: [{id, name, connected_by_app}]}`
   */
  connectedDevices(callback) {
    this.trigger("bluetooth_connected_devices", callback, {});
  }

  /** @callback response `{status, services: [{service_id, characteristics: [{id, properties: string[]}]}]}` */
  getServices(deviceId, callback) {
    this.trigger("bluetooth_get_services", callback, {
      device_id: deviceId
    });
  }

  /** @callback response `{status, value}` */
  read(deviceId, serviceId, characteristicId, callback, encoding) {
    this.trigger("bluetooth_read", callback, {
      device_id: deviceId,
      service_id: serviceId,
      characteristic_id: characteristicId,
      encoding
    });
  }

  /**
   * Writes a value; large values are split into MTU-sized chunks by the app.
   * @callback response `{status}`
   * @param options.withResponse default true
   */
  write(deviceId, serviceId, characteristicId, value, callback) {
    var options = arguments.length > 5 && arguments[5] !== undefined ? arguments[5] : {};
    this.trigger("bluetooth_write", callback, {
      device_id: deviceId,
      service_id: serviceId,
      characteristic_id: characteristicId,
      value,
      encoding: options.encoding,
      with_response: options.withResponse
    });
  }

  /**
   * Subscribes to notifications (or indications with `indicate: true`).
   * @callback response `{status}` once, then `{value}` for every notification
   */
  subscribe(deviceId, serviceId, characteristicId, callback) {
    var options = arguments.length > 4 && arguments[4] !== undefined ? arguments[4] : {};
    this.trigger("bluetooth_subscribe", callback, {
      device_id: deviceId,
      service_id: serviceId,
      characteristic_id: characteristicId,
      encoding: options.encoding,
      indicate: options.indicate
    }, true);
  }

  /** @callback response `{status}` */
  unsubscribe(deviceId, serviceId, characteristicId, callback) {
    this.trigger("bluetooth_unsubscribe", callback, {
      device_id: deviceId,
      service_id: serviceId,
      characteristic_id: characteristicId
    });
  }
}