import globalContext from "../utils/globalThis";
import {generateID} from "../utils/generateID";
import {DeepLinkEvent, DeepLinkListener, DeepLinkListeners} from "../deepLinks";

export interface NativelyTabInfo {
    url: string;
    label?: string;
}

export class Natively {
    private readonly deepLinks = new DeepLinkListeners();

    /** Receive AppsFlyer data when APPSFLYER_ONE_LINK.EMIT_EVENTS is enabled. */
    addDeepLinkListener(handler: DeepLinkListener): () => void {
        const unsubscribe = this.deepLinks.add(handler);
        this.addObserver(() => {
            this.trigger(undefined, 0, undefined, "appsflyer_deep_link_ready");
        });
        return unsubscribe;
    }

    /** @internal Called by the native bridge for each AppsFlyer deep link. */
    _dispatchDeepLink(event: DeepLinkEvent): void {
        this.deepLinks.dispatch(event);
    }

    isDebug: boolean = false;
    min_app_version: number = 0;
    app_version: number = 0;
    injected: boolean = false;
    observers: Function[] = [];
    onNativeError?: Function | null = null;
    onTabChanged?: Function | null = null;

    isIOSApp: boolean =
        globalContext?.navigator?.userAgent?.includes("Natively/iOS") || false;
    isAndroidApp: boolean =
        globalContext?.navigator?.userAgent?.includes("Natively/Android") || false;

    setDebug(isDebug: boolean): void {
        if (globalContext) {
            globalContext.natively.isDebug = isDebug;
        }
    }

    notify(min?: number, current?: number): void {
        if (globalContext) {
            globalContext.natively.injected = true;
            if (min) {
                globalContext.natively.min_app_version = min;
            }
            if (current) {
                globalContext.natively.app_version = current;
            }
        }
        const observers = globalContext?.natively.observers;
        if (globalContext?.natively.isDebug) {
            console.log("[INFO] Notify observers: ", observers.length);
        }
        while (observers.length > 0) {
            const observer = observers.shift();
            observer?.();
        }
    }

    addObserver(fn: Function): void {
        if (globalContext?.natively.injected) {
            fn();
        } else {
            if (globalContext?.natively.isDebug) {
                console.log(`[DEBUG] addObserver: ${fn}`);
            }
            globalContext?.natively.observers.push(fn);
        }
    }

    trigger(
        respId: string | undefined,
        minVersion: number,
        callback: Function | undefined,
        method: string,
        body?: any,
        keepCallback = false,
    ): void {
        const isTestVersion = globalContext?.natively.isDebug;
        if (!globalContext?.natively.injected) {
            globalContext?.natively.addObserver(() => {
                globalContext?.natively.trigger(respId, minVersion, callback, method, body, keepCallback);
            });
            return;
        }
        if (minVersion > globalContext?.natively.app_version) {
            if (isTestVersion) {
                alert(
                    `[ERROR] Please rebuild the app to use this functionality. App Version: ${globalContext?.natively.app_version}, feature version: ${minVersion}`,
                );
            }
            return;
        }
        if (callback) {
            let fullMethodName: string;
            if (respId) {
                fullMethodName = method + "_response" + "_" + respId;
            } else {
                fullMethodName = method + "_response";
            }
            if (globalContext) {
                globalContext[fullMethodName] = function (
                    resp: any,
                    meta: { message?: string } | undefined,
                ) {
                    if (!keepCallback) {
                        delete globalContext[fullMethodName];
                    }
                    globalContext?.$agent.response();
                    if (meta?.message && isTestVersion) {
                        alert(`[ERROR] Error message: ${meta.message}`);
                        return;
                    }
                    if (isTestVersion) {
                        console.log(
                            `[DEBUG] Callback method: ${fullMethodName}, body: ${JSON.stringify(
                                resp,
                            )}, respId: ${respId}`,
                        );
                    }
                    callback(resp, meta);
                };
            }
            if (body) {
                body.response_id = respId;
            } else {
                body = { response_id: respId };
            }
        }
        if (isTestVersion) {
            console.log(
                `[DEBUG] Trigger method: ${method}, body: ${JSON.stringify(body, (key, value) => key === "jwt" ? "[redacted]" : value)}`,
            );
        }
        globalContext?.$agent.trigger(method, body);
    }

    setTabChangedHandler(callback: Function): void {
        if (typeof callback !== 'function') {
            console.warn('[Natively] Tab changed handler must be a function');
            return;
        }
        this.onTabChanged = callback;
    }

    removeTabChangedHandler(): void {
        this.onTabChanged = null;
    }


    setErrorHandler(callback: Function): void {
        if (typeof callback !== 'function') {
        return;
        }
        
        this.onNativeError = callback;
    }

    removeErrorHandler(): void {
      this.onNativeError = null;
    }

    setErrorScreen(showError: boolean): void { 
        globalContext?.natively.trigger(undefined, 0, undefined, "error_screen", { show_error: showError });
    }

    openLogger(): void {
        globalContext?.$agent.natively_logger();
    }

    openConsole(): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "app_console");
    }

    closeApp(): void {
        globalContext?.natively.trigger(undefined, 11, undefined, "app_close");
    }

    showProgress(toggle: boolean): void {
        globalContext?.natively.trigger(undefined, 11, undefined, "app_show_progress", {
            toggle,
        });
    }

    shareImage(image_url: string): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "share_image", {
            url: image_url,
        });
    }

    shareText(text: string): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "share_text", {
            text,
        });
    }

    shareTextAndImage(text: string, image_url: string): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "share_text_and_image", {
            url: image_url,
            text,
        });
    }

    shareFile(file_url: string): void {
        globalContext?.natively.trigger(undefined, 2, undefined, "share_file", {
            url: file_url,
        });
    }

    openExternalURL(url?: string, external?: boolean, showControls?: boolean): void {
        const params: { url: string; view: string; showControls: boolean } = {
            url: typeof url === "undefined" ? "https://buildnatively.com" : url,
            view: typeof external !== "undefined" && external ? "external" : "web",
            showControls: typeof showControls === "undefined" ? true : showControls,
        };
        globalContext?.natively.trigger(undefined, 18, undefined, "open_link", params);
    }
    openExternalApp(url: string): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "open_app", { url });
    }

    showAppToast(type: string, text?: string): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "show_toast", {
            text: text || "",
            type: type || "DEFAULT",
        });
    }

    showAppBanner(type: string, title?: string, description?: string): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "show_banner", {
            type: type || "INFO",
            title: title || "",
            description: description || "",
        });
    }

    analyticsTrackEvent(name: string, data: Record<string, any>): void {
        if (typeof name !== "string" || name.trim().length === 0) {
            throw new TypeError("analyticsTrackEvent: name must be a non-empty string.");
        }
        if (data == null || Object.prototype.toString.call(data) !== "[object Object]") {
            throw new TypeError("analyticsTrackEvent: data is required and must be an object. Use {} for events without parameters.");
        }
        const params = {
            name,
            data,
        };
        globalContext?.natively.trigger(undefined, 37, undefined, "analytics_log_event", params);
    }

    analyticsGetAnonymousUserId(callback: Function): void {
        globalContext?.natively.trigger(undefined, 45, callback, "analytics_get_anonymous_user_id");
    }

    analyticsSetUserId(data: { id: string }): void {
        const params: { user_id: string } = {
            user_id: data.id,
        };
        globalContext?.natively.trigger(
            undefined,
            37,
            undefined,
            "analytics_set_customer_user_id",
            params,
        );
    }

    analyticsSetUserProperty(data: { key: string; value: string }): void {
        const params: { key: string; value: string } = {
            key: data.key,
            value: data.value,
        };
        globalContext?.natively.trigger(
            undefined,
            37,
            undefined,
            "analytics_set_user_property",
            params,
        );
    }

    analyticsSetCustomerUserId(data: { user_id: string }): void {
        const params: { user_id: string } = {
            user_id: data.user_id,
        };
        globalContext?.natively.trigger(
            undefined,
            37,
            undefined,
            "analytics_set_customer_user_id",
            params,
        );
    }

    analyticsSetCustomerIdAndLogSession(data: { user_id: string }): void {
        const params: { user_id: string } = {
            user_id: data.user_id,
        };
        globalContext?.natively.trigger(
            undefined,
            37,
            undefined,
            "analytics_set_customer_id_and_log_session",
            params,
        );
    }

    analyticsWaitForCustomerUserId(data: { wait: boolean }): void {
        const params: { wait: boolean } = {
            wait: data.wait,
        };
        globalContext?.natively.trigger(
            undefined,
            37,
            undefined,
            "analytics_wait_for_customer_user_id",
            params,
        );
    }

    requestAppReview(): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "request_review");
    }

    attShowPopup(callback: Function): void {
        globalContext?.natively.trigger(undefined, 41, callback, "att_show_popup");
    }

    attGetStatus(callback: Function): void {
        globalContext?.natively.trigger(undefined, 41, callback, "att_get_status");
    }

    umpShowPopup(callback: Function): void {
        globalContext?.natively.trigger(undefined, 46, callback, "ump_show_popup");
    }

    umpGetStatus(callback: Function): void {
        globalContext?.natively.trigger(undefined, 46, callback, "ump_get_status");
    }

    umpShowPrivacyOptions(callback: Function): void {
        globalContext?.natively.trigger(
            undefined,
            46,
            callback,
            "ump_show_privacy_options",
        );
    }

    getInsets(callback: Function): void {
        globalContext?.natively.trigger(undefined, 36, callback, "get_insets");
    }

    getLocales(callback: Function): void {
        globalContext?.natively.trigger(undefined, 40, callback, "get_locales");
    }

    setLocale(locale: string, callback?: Function): void {
        globalContext?.natively.trigger(undefined, 40, callback, "set_locale", { locale });
    }

    setAppBackgroundColor(color: string): void {
        globalContext?.natively.trigger(undefined, 1, undefined, "app_background", { color });
    }

    setAppProgressColor(color: string): void {
        globalContext?.natively.trigger(undefined, 1, undefined, "app_progress", { color });
    }

    setAppSwipeNavigation(toggle: boolean): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "app_navigation", { toggle });
    }

    setAppPullToRefresh(toggle: boolean): void {
        globalContext?.natively.trigger(undefined, 1, undefined, "app_pull", { toggle });
    }

    setAppSafeAreaTop(toggle: boolean): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "app_safearea_top", { toggle });
    }

    setAppOrientation(orientation: string): void {
        globalContext?.natively.trigger(undefined, 3, undefined, "app_orientation", { orientation });
    }

    setAppStatusBarStyle(style: string): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "status_bar_style", { style });
    }

    hideLoadingScreen(): void {
        globalContext?.natively.trigger(undefined, 17, undefined, "loading_screen", {
            show_loader: false,
            auto_hide: true,
        });
    }

    showLoadingScreen(autoHide?: boolean): void {
        globalContext?.natively.trigger(undefined, 17, undefined, "loading_screen", {
            show_loader: true,
            auto_hide: autoHide || false,
        });
    }

    openAppSettings(): void {
        globalContext?.natively.trigger(undefined, 0, undefined, "open_appsettings");
    }

    showTabBar(): void {
        globalContext?.natively.trigger(
          undefined,
          33,
          undefined,
          "show_tab_bar"
        );
    }

    enableWakelock(): void {
        globalContext?.natively.trigger(undefined, 34, undefined, "wakelock_enable");
    }

    disableWakelock(): void {
        globalContext?.natively.trigger(undefined, 34, undefined, "wakelock_disable");
    }

     enableScreenshotProtection(toggle: boolean): void {
        globalContext?.natively.trigger(undefined, 49, undefined, "screenshot_protection", { toggle });
    }

    hideTabBar(): void {
        globalContext?.natively.trigger(
          undefined,
          33,
          undefined,
          "hide_tab_bar"
        );
    }

    setTabBadge(tabIndex: number, count: number): void {
        globalContext?.natively.trigger(undefined, 33, undefined, "set_tab_badge", {
            tabIndex,
            count,
        });
    }

    removeTabBadge(tabIndex: number): void {
        globalContext?.natively.trigger(undefined, 33, undefined, "remove_tab_badge", {
            tabIndex,
        });
    }

    getTabInfo(callback: (response: {tabs: NativelyTabInfo[]}) => void): void {
        globalContext?.natively.trigger(generateID(), 33, callback, "get_tab_info");
    }

    reloadWebview(): void {
        globalContext?.natively.trigger(undefined, 35, undefined, "reset_webview");
    }

     getBatteryInfo(callback: Function): void {
        globalContext?.natively.trigger(undefined, 43, callback, "battery_info");
    }

    hapticPattern(pattern: string, delay: number): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "haptic_pattern", {
            pattern,
            delay,
        });
    }

     openPDF(options: { url?: string; base64?: string; fileName?: string; download?: boolean }, callback?: Function): void {
        const params = {
            url: options.url || '',
            base64: options.base64 || '',
            fileName: options.fileName || `pdf-${new Date().getTime()}.pdf`,
            download: options.download === true
        };

        globalContext?.natively.trigger(undefined, 38, callback, "open_pdf", params);
    }

    hapticImpact(type: string): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "haptic_impact", { type });
    }

    hapticNotification(type: string): void {
        globalContext?.natively.trigger(undefined, 22, undefined, "haptic_notification", { type });
    }


}
