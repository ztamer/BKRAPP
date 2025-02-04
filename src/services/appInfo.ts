import DeviceInfo from 'react-native-device-info';
import * as Keychain from 'react-native-keychain';
import uuid from 'react-native-uuid';
import deviceIdSingleton from '../singletons/deviceId';
import * as env from '../../env.json';

export const getVersion = (): string => DeviceInfo.getVersion();
export const getBuildNumber = (): string => DeviceInfo.getBuildNumber();
export const getDeviceID = (): string => DeviceInfo.getDeviceId();

const getOrCreateDeviceId = async () => {
  try {
    const deviceId = deviceIdSingleton.getDeviceId();

    // retrieve from singleton
    if (deviceId) {
      return deviceId;
    }

    // else retrieve from keychain
    const credentials = await Keychain.getGenericPassword({
      service: env.DEVICE_ID_KEYSTORE_KEY,
    });

    if (credentials && credentials.password) {
      deviceIdSingleton.setDeviceId(credentials.password);
      return credentials.password;
    }

    // else create new uuid and save in keychain
    const newId = uuid.v4();
    await Keychain.setGenericPassword(env.DEVICE_ID_KEYSTORE_KEY, newId, {
      service: env.DEVICE_ID_KEYSTORE_KEY,
    });
    deviceIdSingleton.setDeviceId(newId);
    return newId;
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
