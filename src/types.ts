import {NativelySalesforceNotifications} from "./classes/NativelySalesforceNotifications";
import {Natively} from "./classes/Natively";
import {NativelyAdmobBanner} from "./classes/NativelyAdmobBanner";
import {NativelyAdmobInterstitial} from "./classes/NativelyAdmobInterstitial";
import {NativelyAdmobRewarded} from "./classes/NativelyAdmobRewarded";
import {NativelyAppleSignInService} from "./classes/NativelyAppleSignInService";
import {NativelyAudioRecorder} from "./classes/NativelyAudioRecorder";
import {NativelyAudioPlayer} from "./classes/NativelyAudioPlayer";
import {NativelyBiometrics} from "./classes/NativelyBiometrics";
import {NativelyCamera} from "./classes/NativelyCamera";
import {NativelyClipboard} from "./classes/NativelyClipboard";
import {NativelyContacts} from "./classes/NativelyContacts";
import { NativelyCalendar } from "./classes/NativelyCalendar";
import {NativelyDatePicker} from "./classes/NativelyDatePicker";
import {NativelyGeolocation} from "./classes/NativelyGeolocation";
import {NativelyHealth} from "./classes/NativelyHealth";
import {NativelyInfo} from "./classes/NativelyInfo";
import {NativelyLocation} from "./classes/NativelyLocation";
import {NativelyMediaPicker} from "./classes/NativelyMediaPicker";
import {NativelyMessage} from "./classes/NativelyMessage";
import {NativelyNFCService} from "./classes/NativelyNFCService";
import {NativelyBluetooth} from "./classes/NativelyBluetooth";
import {NativelyNotifications} from "./classes/NativelyNotifications";
import {NativelyPurchases} from "./classes/NativelyPurchases";
import {NativelyScanner} from "./classes/NativelyScanner";
import {NativelyStorage} from "./classes/NativelyStorage";
import {NativelyFirebaseNotifications} from "./classes/NativelyFirebaseNotifications";
import {NativelyKlaviyoNotifications} from "./classes/NativelyKlaviyoNotifications";
import type {NativelyWonderPushNotifications} from "./classes/NativelyWonderPushNotifications";

interface NativelyProps {
    natively: Natively;
    NativelyAdmobBanner: NativelyAdmobBanner;
    NativelyAdmobInterstitial: NativelyAdmobInterstitial;
    NativelyAdmobRewarded: NativelyAdmobRewarded;
    NativelyAppleSignInService: NativelyAppleSignInService;
    NativelyAudioRecorder: NativelyAudioRecorder;
    NativelyAudioPlayer: NativelyAudioPlayer;
    NativelyBiometrics: NativelyBiometrics;
    NativelyCamera: NativelyCamera;
    NativelyClipboard: NativelyClipboard;
    NativelyContacts: NativelyContacts;
    NativelyCalendar: NativelyCalendar;
    NativelyDatePicker: NativelyDatePicker;
    NativelyGeolocation: NativelyGeolocation;
    NativelyHealth: NativelyHealth;
    NativelyInfo: NativelyInfo;
    NativelyLocation: NativelyLocation;
    NativelyMediaPicker: NativelyMediaPicker;
    NativelyMessage: NativelyMessage;
    NativelyNFCService: NativelyNFCService;
    NativelyBluetooth: NativelyBluetooth;
    NativelySalesforceNotifications: NativelySalesforceNotifications;
    NativelyNotifications: NativelyNotifications;
    NativelyPurchases: NativelyPurchases;
    NativelyScanner: NativelyScanner;
    NativelyStorage: NativelyStorage;
    NativelyFirebaseNotifications: NativelyFirebaseNotifications;
    NativelyKlaviyoNotifications: NativelyKlaviyoNotifications;
    NativelyWonderPushNotifications: typeof NativelyWonderPushNotifications;
    $agent: never;
}

declare global {
    const natively: Natively;
    const $agent: never;
    // Global classes are optional here as soon as we use them by importing from 'natively' module

    interface Window extends NativelyProps {}
}
