import DeviceInfo from 'react-native-device-info';
import * as Keychain from 'react-native-keychain';
import deviceIdSingleton from '../singletons/deviceId';
import * as env from '../../env.json';

export const getVersion = (): string => DeviceInfo.getVersion();
export const getBuildNumber = (): string => DeviceInfo.getBuildNumber();
export const getDeviceID = (): string => DeviceInfo.getDeviceId();

/**
 * unique device id
 * iOS: Uses Keychain — survives app data clear and reinstall
 * Android: Uses DeviceInfo.getUniqueId() — survives app data clear and reinstall
 */
const getOrCreateDeviceId = async () => {
  try {
    //return from singleton if already set
    const cachedId = deviceIdSingleton.getDeviceId();
    if (cachedId) {
      return cachedId;
    }

    //try to retrieve from secure storage
    const credentials = await Keychain.getGenericPassword({
      service: env.DEVICE_ID_KEYSTORE_KEY,
    });

    if (credentials && credentials.password) {
      deviceIdSingleton.setDeviceId(credentials.password);
      return credentials.password;
    }

    //fallback to persistent unique device ID
    const fallbackId = await DeviceInfo.getUniqueId();

    await Keychain.setGenericPassword('device-id', fallbackId, {
      service: env.DEVICE_ID_KEYSTORE_KEY,
      accessible: Keychain.ACCESSIBLE.ALWAYS_THIS_DEVICE_ONLY,
    });

    deviceIdSingleton.setDeviceId(fallbackId);
    return fallbackId;
  } catch (error) {
    console.error('Error accessing Keychain:', error);
    throw error;
  }
};

export const getDeviceUUIDAsString = async () => {
  try {
    return await getOrCreateDeviceId();
  } catch (error) {
    console.error('Error getting device UUID:', error);
    return '';
  }
};

export const getDeviceUUID = async (): Promise<string> =>
  DeviceInfo.getUniqueId();
export const getDeviceModel = (): string => DeviceInfo.getModel();
export const getDeviceModelNumber = (): string => DeviceInfo.getSystemVersion();
