import DeviceInfo from 'react-native-device-info';

export const getVersion = (): string => DeviceInfo.getVersion();
export const getBuildNumber = (): string => DeviceInfo.getBuildNumber();
export const getDeviceID = (): string => DeviceInfo.getDeviceId();
export const getDeviceUUIDAsString = (): string => {
  try {
    return 'rachedtest100';
    //return DeviceInfo.getUniqueIdSync();
  } catch (error) {
    console.error('Error getting device UUID:', error);
    return '';
  }
};
export const getDeviceUUID = async (): Promise<string> =>
  DeviceInfo.getUniqueId();
export const getDeviceModel = (): string => DeviceInfo.getModel();
export const getDeviceModelNumber = (): string => DeviceInfo.getSystemVersion();
