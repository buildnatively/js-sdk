import { DeepLinkEvent, DeepLinkListener } from "../deepLinks";
export interface NativelyTabInfo {
    url: string;
    label?: string;
}
export declare class Natively {
    private readonly deepLinks;
    /** Receive AppsFlyer data when APPSFLYER_ONE_LINK.EMIT_EVENTS is enabled. */
    addDeepLinkListener(handler: DeepLinkListener): () => void;
    /** @internal Called by the native bridge for each AppsFlyer deep link. */
    _dispatchDeepLink(event: DeepLinkEvent): void;
    isDebug: boolean;
    min_app_version: number;
    app_version: number;
    injected: boolean;
    observers: Function[];
    onNativeError?: Function | null;
    onTabChanged?: Function | null;
    isIOSApp: boolean;
    isAndroidApp: boolean;
    setDebug(isDebug: boolean): void;
    notify(min?: number, current?: number): void;
    addObserver(fn: Function): void;
    trigger(respId: string | undefined, minVersion: number, callback: Function | undefined, method: string, body?: any, keepCallback?: boolean): void;
    setTabChangedHandler(callback: Function): void;
    removeTabChangedHandler(): void;
    setErrorHandler(callback: Function): void;
    removeErrorHandler(): void;
    setErrorScreen(showError: boolean): void;
    openLogger(): void;
    openConsole(): void;
    closeApp(): void;
    showProgress(toggle: boolean): void;
    shareImage(image_url: string): void;
    shareText(text: string): void;
    shareTextAndImage(text: string, image_url: string): void;
    shareFile(file_url: string): void;
    openExternalURL(url?: string, external?: boolean, showControls?: boolean): void;
    openExternalApp(url: string): void;
    showAppToast(type: string, text?: string): void;
    showAppBanner(type: string, title?: string, description?: string): void;
    analyticsTrackEvent(name: string, data: Record<string, any>): void;
    analyticsGetAnonymousUserId(callback: Function): void;
    analyticsSetUserId(data: {
        id: string;
    }): void;
    analyticsSetUserProperty(data: {
        key: string;
        value: string;
    }): void;
    analyticsSetCustomerUserId(data: {
        user_id: string;
    }): void;
    analyticsSetCustomerIdAndLogSession(data: {
        user_id: string;
    }): void;
    analyticsWaitForCustomerUserId(data: {
        wait: boolean;
    }): void;
    requestAppReview(): void;
    attShowPopup(callback: Function): void;
    attGetStatus(callback: Function): void;
    umpShowPopup(callback: Function): void;
    umpGetStatus(callback: Function): void;
    umpShowPrivacyOptions(callback: Function): void;
    getInsets(callback: Function): void;
    getLocales(callback: Function): void;
    setLocale(locale: string, callback?: Function): void;
    setAppBackgroundColor(color: string): void;
    setAppProgressColor(color: string): void;
    setAppSwipeNavigation(toggle: boolean): void;
    setAppPullToRefresh(toggle: boolean): void;
    setAppSafeAreaTop(toggle: boolean): void;
    setAppOrientation(orientation: string): void;
    setAppStatusBarStyle(style: string): void;
    hideLoadingScreen(): void;
    showLoadingScreen(autoHide?: boolean): void;
    openAppSettings(): void;
    showTabBar(): void;
    enableWakelock(): void;
    disableWakelock(): void;
    enableScreenshotProtection(toggle: boolean): void;
    hideTabBar(): void;
    setTabBadge(tabIndex: number, count: number): void;
    removeTabBadge(tabIndex: number): void;
    getTabInfo(callback: (response: {
        tabs: NativelyTabInfo[];
    }) => void): void;
    reloadWebview(): void;
    getBatteryInfo(callback: Function): void;
    hapticPattern(pattern: string, delay: number): void;
    openPDF(options: {
        url?: string;
        base64?: string;
        fileName?: string;
        download?: boolean;
    }, callback?: Function): void;
    hapticImpact(type: string): void;
    hapticNotification(type: string): void;
}
