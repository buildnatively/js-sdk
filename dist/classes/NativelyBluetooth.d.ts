/** Value encoding for read/write/subscribe. Hex accepts `0a1b`, `0A 1B` and `0a:1b`. */
export type NativelyBluetoothEncoding = "hex" | "base64" | "utf8";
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
export declare class NativelyBluetooth {
    private trigger;
    /**
     * Scans for nearby devices.
     * @callback response `{status, devices: [{id, name, rssi, is_paired, service_uuids}]}`
     * @param options.timeout seconds, 1–60, default 5
     */
    scan(callback: Function, options?: {
        services?: string[];
        namePrefix?: string;
        timeout?: number;
    }): void;
    /**
     * Connects to a device.
     * @callback response `{status, mtu}`; later, on an unexpected drop, `{state: "disconnected", message}`
     * @param timeout seconds, default 10
     */
    connect(deviceId: string, callback: Function, timeout?: number): void;
    /** @callback response `{status}` */
    disconnect(deviceId: string, callback: Function): void;
    /** @callback response `{status, is_connected, is_paired}`; `is_paired` can be null on iOS */
    connectionState(deviceId: string, callback: Function): void;
    /**
     * Lists devices connected to the phone by any app, plus the ones connected through this SDK.
     * On iOS the system list only includes devices with standard 18XX services.
     * @callback response `{status, devices: [{id, name, connected_by_app}]}`
     */
    connectedDevices(callback: Function): void;
    /** @callback response `{status, services: [{service_id, characteristics: [{id, properties: string[]}]}]}` */
    getServices(deviceId: string, callback: Function): void;
    /** @callback response `{status, value}` */
    read(deviceId: string, serviceId: string, characteristicId: string, callback: Function, encoding?: NativelyBluetoothEncoding): void;
    /**
     * Writes a value; large values are split into MTU-sized chunks by the app.
     * @callback response `{status}`
     * @param options.withResponse default true
     */
    write(deviceId: string, serviceId: string, characteristicId: string, value: string, callback: Function, options?: {
        encoding?: NativelyBluetoothEncoding;
        withResponse?: boolean;
    }): void;
    /**
     * Subscribes to notifications (or indications with `indicate: true`).
     * @callback response `{status}` once, then `{value}` for every notification
     */
    subscribe(deviceId: string, serviceId: string, characteristicId: string, callback: Function, options?: {
        encoding?: NativelyBluetoothEncoding;
        indicate?: boolean;
    }): void;
    /** @callback response `{status}` */
    unsubscribe(deviceId: string, serviceId: string, characteristicId: string, callback: Function): void;
}
