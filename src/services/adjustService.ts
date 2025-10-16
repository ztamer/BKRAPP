import {
  Adjust,
  AdjustConfig,
  AdjustEvent,
  AdjustAttribution,
  AdjustDeferredDeeplink,
} from 'react-native-adjust';
import { Platform } from 'react-native';
import { MMKV } from 'react-native-mmkv';
import env from '../../env.json';
import { LoggerService } from '@platform/rise-frontend-core';

// Hardcoded Adjust tokens for UAT environment
// These tokens bypass the env file loading issue in CI/CD pipeline
const ADJUST_APP_TOKEN = '2ehmh1hrvuyo';
const ADJUST_DOWNLOAD_TOKEN = 'yvqi4f';
const ADJUST_INSTALL_TOKEN = '4z63f9';

export interface AdjustAttributionData {
  trackerToken: string;
  trackerName: string;
  network: string;
  campaign: string;
  adgroup: string;
  creative: string;
  clickLabel: string;
  adid: string;
  costType: string;
  costAmount: number;
  costCurrency: string;
}

export interface AdjustDeepLinkData {
  url: string;
  scheme: string;
  path: string;
  parameters: Record<string, string>;
  campaign?: string;
  adgroup?: string;
  creative?: string;
  network?: string;
  timestamp: number;
}

const storage = new MMKV({
  id: 'adjust-attribution-storage',
  encryptionKey: 'adjust-secure-key-2025',
});

const ATTRIBUTION_STORAGE_KEY = 'adjust_attribution_data';
const DEEPLINK_STORAGE_KEY = 'adjust_deeplink_data';

let cachedAttributionData: AdjustAttributionData | null = null;
let cachedDeepLinkData: AdjustDeepLinkData | null = null;

let isInitialized = false;


const handleAttributionCallback = (attribution: AdjustAttribution): void => {
  try {
    LoggerService.log('Adjust: Attribution callback received');

    const attributionData: AdjustAttributionData = {
      trackerToken: attribution.trackerToken || '',
      trackerName: attribution.trackerName || '',
      network: attribution.network || '',
      campaign: attribution.campaign || '',
      adgroup: attribution.adgroup || '',
      creative: attribution.creative || '',
      clickLabel: attribution.clickLabel || '',
      adid: (attribution as any).adid || '',
      costType: attribution.costType || '',
      costAmount: attribution.costAmount || 0,
      costCurrency: attribution.costCurrency || '',
    };

    LoggerService.log('Adjust: Attribution Data Received:', {
      network: attributionData.network,
      campaign: attributionData.campaign,
      trackerName: attributionData.trackerName,
      adid: attributionData.adid,
    });

    storage.set(ATTRIBUTION_STORAGE_KEY, JSON.stringify(attributionData));

    cachedAttributionData = attributionData;

    LoggerService.log('Adjust: Attribution data stored successfully');
  } catch (error) {
    LoggerService.error('Adjust: Error handling attribution callback:', error);
  }
};

export const processAdjustDeeplink = (
  url: string,
): AdjustDeepLinkData | null => {
  try {
    if (!url || url.trim().length === 0) {
      return null;
    }

    LoggerService.log('Adjust: Processing deep link URL:', url);

    const urlObj = new URL(url);
    const scheme = urlObj.protocol.replace(':', '');
    const path = urlObj.pathname || '';

    const parameters: Record<string, string> = {};
    urlObj.searchParams.forEach((value, key) => {
      parameters[key] = value;
    });

    const deeplinkData: AdjustDeepLinkData = {
      url,
      scheme,
      path,
      parameters,
      campaign: parameters.campaign || parameters.utm_campaign,
      adgroup: parameters.adgroup || parameters.utm_adgroup,
      creative: parameters.creative || parameters.utm_creative,
      network: parameters.network || parameters.utm_source,
      timestamp: Date.now(),
    };

    LoggerService.log('Adjust: Deep link parsed successfully:', {
      scheme: deeplinkData.scheme,
      path: deeplinkData.path,
      campaign: deeplinkData.campaign,
      network: deeplinkData.network,
      parameterCount: Object.keys(parameters).length,
    });

    return deeplinkData;
  } catch (error) {
    LoggerService.error('Adjust: Error processing deep link URL:', error);
    return null;
  }
};

const handleDeferredDeeplink = (
  deferredDeeplink: AdjustDeferredDeeplink,
): void => {
  try {
    const deeplink =
      (deferredDeeplink as any)?.deeplink ||
      (deferredDeeplink as any)?.uri ||
      String(deferredDeeplink);

    LoggerService.log('Adjust: Deferred deep link received:', deeplink);

    const deeplinkData = processAdjustDeeplink(deeplink);

    if (deeplinkData) {
      storage.set(DEEPLINK_STORAGE_KEY, JSON.stringify(deeplinkData));
      cachedDeepLinkData = deeplinkData;

      LoggerService.log('Adjust: Deferred deep link data stored:', {
        campaign: deeplinkData.campaign,
        network: deeplinkData.network,
        scheme: deeplinkData.scheme,
        path: deeplinkData.path,
      });
    }
  } catch (error) {
    LoggerService.error('Adjust: Error handling deferred deep link:', error);
  }
};

export const initializeAdjust = (): void => {
  try {
    
    
    
    
    
    
    

    if (isInitialized) {
      
      LoggerService.log('Adjust SDK already initialized');
      return;
    }

    // STEP 1: Extract and validate app token specifically for SDK init
    
    const appToken = ADJUST_APP_TOKEN;
    

    // Fail-safe validation before SDK initialization
    if (!appToken) {
      console.error('❌❌❌ CRITICAL: App token is undefined or null');
      LoggerService.error('Adjust app token is undefined or null');
      return;
    }

    if (appToken.length === 0) {
      console.error('❌❌❌ CRITICAL: App token is empty string');
      LoggerService.error('Adjust app token is empty string');
      return;
    }

    if (!/^[a-z0-9]+$/.test(appToken)) {
      console.error('❌❌❌ CRITICAL: App token format is invalid');
      console.error('Expected: alphanumeric lowercase, Got:', appToken);
      LoggerService.error('Adjust app token format is invalid');
      return;
    }

    // STEP 3: Initialize SDK with validated token
    const adjustConfig = new AdjustConfig(
      appToken,
      AdjustConfig.EnvironmentProduction,
    );

    if (__DEV__) {
      adjustConfig.setLogLevel(AdjustConfig.LogLevelVerbose);
      LoggerService.log(
        'Adjust SDK: Verbose logging enabled (Development mode)',
      );
    } else {
      adjustConfig.setLogLevel(AdjustConfig.LogLevelInfo);
    }

    adjustConfig.setAttributionCallback((attribution: AdjustAttribution) => {
      handleAttributionCallback(attribution);
    });

    adjustConfig.setDeferredDeeplinkCallback(
      (deferredDeeplink: AdjustDeferredDeeplink) => {
        handleDeferredDeeplink(deferredDeeplink);
      },
    );

    Adjust.initSdk(adjustConfig);

    isInitialized = true;

    LoggerService.log(
      `Adjust SDK initialized successfully with token: ${appToken.substring(
        0,
        4,
      )}****`,
    );

    if (Platform.OS === 'ios') {
      requestTrackingPermission();
    }

  } catch (error) {
    console.error('❌❌❌ Error initializing Adjust SDK:', error);
    LoggerService.error('Error initializing Adjust SDK:', error);
  }
};

const requestTrackingPermission = (): void => {
  try {
    Adjust.requestAppTrackingAuthorization(status => {
      LoggerService.log(`Adjust: ATT authorization status: ${status}`);

      switch (status) {
        case 0:
          LoggerService.log('Adjust: ATT permission not determined');
          break;
        case 1:
          LoggerService.log('Adjust: ATT permission restricted');
          break;
        case 2:
          LoggerService.log('Adjust: ATT permission denied');
          break;
        case 3:
          LoggerService.log('Adjust: ATT permission authorized');
          break;
        default:
          LoggerService.log(`Adjust: ATT permission unknown status: ${status}`);
      }
    });
  } catch (error) {
    LoggerService.error('Error requesting ATT permission:', error);
  }
};

export const getAttributionData = (): AdjustAttributionData | null => {
  try {
    if (cachedAttributionData) {
      return cachedAttributionData;
    }

    const storedData = storage.getString(ATTRIBUTION_STORAGE_KEY);
    if (storedData) {
      cachedAttributionData = JSON.parse(storedData) as AdjustAttributionData;
      return cachedAttributionData;
    }

    return null;
  } catch (error) {
    LoggerService.error('Adjust: Error retrieving attribution data:', error);
    return null;
  }
};

export const clearAttributionData = (): void => {
  try {
    cachedAttributionData = null;
    storage.delete(ATTRIBUTION_STORAGE_KEY);
    LoggerService.log('Adjust: Attribution data cleared successfully');
  } catch (error) {
    LoggerService.error('Adjust: Error clearing attribution data:', error);
  }
};

export const isAdjustInitialized = (): boolean => {
  return isInitialized;
};

export const trackDownloadEvent = (): void => {
  try {
    
    
    

    if (!isInitialized) {
      console.error('❌ Adjust SDK not initialized - cannot track event');
      LoggerService.warn(
        'Adjust SDK not initialized. Cannot track download event.',
      );
      return;
    }

    const downloadToken = ADJUST_DOWNLOAD_TOKEN;
    
    if (!downloadToken) {
      console.error('❌ Download token is undefined or null');
      LoggerService.warn('Adjust download token is undefined or null');
      return;
    }

    if (downloadToken.length === 0) {
      console.error('❌ Download token is empty string');
      LoggerService.warn('Adjust download token is empty string');
      return;
    }

    const adjustEvent = new AdjustEvent(downloadToken);

    Adjust.trackEvent(adjustEvent);

    LoggerService.log(
      `Adjust: Download event tracked successfully (Token: ${downloadToken})`,
    );
  } catch (error) {
    LoggerService.error('Error tracking Adjust download event:', error);
  }
};

export const trackInstallEvent = (): void => {
  try {
    
    if (!isInitialized) {
      console.error('❌ Adjust SDK not initialized - cannot track event');
      LoggerService.warn(
        'Adjust SDK not initialized. Cannot track install event.',
      );
      return;
    }

    const installToken = ADJUST_INSTALL_TOKEN;
    
    
    
    

    if (!installToken) {
      console.error('❌ Install token is undefined or null');
      LoggerService.warn('Adjust install token is undefined or null');
      return;
    }

    if (installToken.length === 0) {
      console.error('❌ Install token is empty string');
      LoggerService.warn('Adjust install token is empty string');
      return;
    }

    
    const adjustEvent = new AdjustEvent(installToken);

    
    Adjust.trackEvent(adjustEvent);

    
    

    LoggerService.log(
      `Adjust: Install event tracked successfully (Token: ${installToken})`,
    );
  } catch (error) {
    LoggerService.error('Error tracking Adjust install event:', error);
  }
};

export const getDeepLinkData = (): AdjustDeepLinkData | null => {
  try {
    if (cachedDeepLinkData) {
      return cachedDeepLinkData;
    }

    const storedData = storage.getString(DEEPLINK_STORAGE_KEY);
    if (storedData) {
      cachedDeepLinkData = JSON.parse(storedData) as AdjustDeepLinkData;
      return cachedDeepLinkData;
    }

    return null;
  } catch (error) {
    LoggerService.error('Adjust: Error retrieving deep link data:', error);
    return null;
  }
};

export const clearDeepLinkData = (): void => {
  try {
    cachedDeepLinkData = null;
    storage.delete(DEEPLINK_STORAGE_KEY);
    LoggerService.log('Adjust: Deep link data cleared successfully');
  } catch (error) {
    LoggerService.error('Adjust: Error clearing deep link data:', error);
  }
};

export const getAdjustTokens = () => {
  return {
    appToken: ADJUST_APP_TOKEN,
    downloadToken: ADJUST_DOWNLOAD_TOKEN,
    installToken: ADJUST_INSTALL_TOKEN,
  };
};

export { Adjust };
