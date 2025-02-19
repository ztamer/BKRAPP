import { isIOS } from '@/helpers/utils';
import FlagSecure from 'react-native-flag-secure-android';
import Config from 'react-native-config';
import ScreenGuardModule from 'react-native-screenguard';
import JailMonkey from 'jail-monkey';
import DeviceInfo from 'react-native-device-info';
import { isDeviceRooted } from 'react-native-detect-frida';
import { Dispatch, SetStateAction } from 'react';
import { LoggerService } from '@platform/rise-frontend-core';
import { Alert } from 'react-native';

const freeRaspConfig = {
  androidConfig: {
    packageName: 'com.fab.lime',
    certificateHashes: [Config.SIGNING_KEYSTORE_B64 as string],
    supportedAlternativeStores: ['com.sec.android.app.samsungapps'],
  },
  iosConfig: {
    appBundleId: 'com.fab.lime',
    appTeamId: Config.TEAM_ID as string,
  },
  watcherMail: 'your_email_address@example.com',
  isProd: true,
};

const freeRaspActions = (setIsJailBroken: Dispatch<SetStateAction<boolean>>) =>
  Config.ENABLE_JAILBREAK_PROTECTION !== 'true'
    ? {}
    : {
        // Android & iOS
        privilegedAccess: () => {
          LoggerService.debug('privilegedAccess');
          setIsJailBroken(true);
        },
        // Android & iOS
        debug: () => {
          LoggerService.debug('debug');
          setIsJailBroken(true);
        },
        // Android & iOS
        simulator: () => {
          LoggerService.debug('simulator');
          setIsJailBroken(true);
        },
        // Android & iOS
        appIntegrity: () => {
          LoggerService.debug('appIntegrity');
          setIsJailBroken(true);
        },
        // Android & iOS
        unofficialStore: () => {
          LoggerService.debug('unofficialStore');
          setIsJailBroken(true);
        },
        // Android & iOS
        hooks: () => {
          LoggerService.debug('hooks');
          setIsJailBroken(true);
        },
        // Android & iOS
        deviceBinding: () => {
          LoggerService.debug('deviceBinding');
          setIsJailBroken(true);
        },
        // iOS only
        deviceID: () => {
          LoggerService.debug('deviceID');
          setIsJailBroken(true);
        },
        // Android only
        obfuscationIssues: () => {
          LoggerService.debug('obfuscationIssues');
          setIsJailBroken(true);
        },
        // Android only
        devMode: () => {
          LoggerService.debug('devMode');
          setIsJailBroken(true);
        },
        // Android only
        adbEnabled: () => {
          LoggerService.debug('adbEnabled');
          setIsJailBroken(true);
        },
      };

const configureScreenShotAndroid = () => {
  if (isIOS) {
    return;
  }

  if (Config.ENABLE_SCREENSHOT_PROTECTION === 'true') {
    Alert.alert('activating flagsecure');
    FlagSecure.activate();
  } else {
    Alert.alert('deactivating flagsecure');
    FlagSecure.deactivate();
  }
};

const configureScreenShotIOS = () => {
  if (Config.ENABLE_SCREENSHOT_PROTECTION === 'true' && isIOS) {
    ScreenGuardModule.register({
      backgroundColor: '#C3D72D',
      timeAfterResume: 2000,
    });
  }
};

interface CheckStatus {
  id: number;
  name: string;
  state: boolean;
}

interface RootCheckResult {
  isRooted: boolean;
  checkStatus: CheckStatus[]; //Android Only
}

const configureJailBreak = async () => {
  let isJailBroken = false;

  Alert.alert(
    //eslint-disable @typescript-eslint/restrict-template-expressions
    `Config.ENABLE_JAILBREAK_PROTECTION ${Config.ENABLE_JAILBREAK_PROTECTION?.toString()}`,
  );
  Alert.alert(
    //eslint-disable @typescript-eslint/restrict-template-expressions
    `Config.ENABLE_SCREENSHOT_PROTECTION ${Config.ENABLE_SCREENSHOT_PROTECTION?.toString()}`,
  );

  if (Config.ENABLE_JAILBREAK_PROTECTION !== 'true') {
    return false;
  }

  try {
    // is this device JailBroken on iOS/Android?
    if (JailMonkey.isJailBroken()) {
      isJailBroken = true;
    }
    //frida: is this device JailBroken on iOS/Android? (SU EXISTS,SUPERUSER APK,SU BINARY,BUSYBOX BINARY,XPOSED)
    const fridaJailBreakReslt: RootCheckResult = await isDeviceRooted();

    if (
      fridaJailBreakReslt.isRooted ||
      fridaJailBreakReslt.checkStatus.some(feature => feature.state)
    ) {
      isJailBroken = true;
    }
    // Can this device mock location - no need to root!
    if (JailMonkey.canMockLocation()) {
      isJailBroken = true;
    }
    // (ANDROID ONLY) Check if application is running on external storage
    if (!isIOS && JailMonkey.isOnExternalStorage()) {
      isJailBroken = true;
    }
    //check if app is running in debug mode
    const isDebugMode = await JailMonkey.isDebuggedMode();
    //eslint-disable @typescript-eslint/restrict-plus-operands
    Alert.alert('isDebugMode ' + isDebugMode);
    if (isDebugMode) {
      isJailBroken = true;
    }
    //check if app is running on emlator
    const isEmulator = await DeviceInfo.isEmulator();
    //eslint-disable @typescript-eslint/restrict-plus-operands
    Alert.alert('isEmulator ' + isEmulator);
    if (isEmulator) {
      isJailBroken = true;
    }

    return isJailBroken;
  } catch (error) {
    console.error('Error checking security', error);
    return isJailBroken;
  }
};

export {
  configureScreenShotAndroid,
  configureScreenShotIOS,
  configureJailBreak,
  freeRaspConfig,
  freeRaspActions,
};
