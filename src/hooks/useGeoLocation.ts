import { LoggerService } from '@platform/rise-frontend-core';
import Geolocation, {
  GeolocationResponse,
} from '@react-native-community/geolocation';
import { PermissionsAndroid, Platform } from 'react-native';

export const useGeoLocation = () => {
  const checkLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
      );
      return granted;
    }
    return true;
  };

  const requestLocationPermission = async () => {
    const alreadyGranted = await checkLocationPermission();
    if (Platform.OS === 'android' && !alreadyGranted) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_FINE_LOCATION,
        {
          title: 'Location Permission',
          message: 'Lime needs access to your location.',
          buttonNeutral: 'Ask Me Later',
          buttonNegative: 'Cancel',
          buttonPositive: 'OK',
        },
      );
      return granted === PermissionsAndroid.RESULTS.GRANTED;
    }
    return true;
  };

  const getCurrentLocation = async (
    successCb: (geoLocation: GeolocationResponse) => void,
  ) => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      Geolocation.getCurrentPosition(
        position => {
          successCb(position);
        },
        error => {
          LoggerService.error(error);
        },
        {
          enableHighAccuracy: false,
          timeout: 20000,
        },
      );
    }
  };

  return {
    getCurrentLocation,
  };
};
