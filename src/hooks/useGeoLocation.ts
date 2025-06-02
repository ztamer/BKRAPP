import { LoggerService } from '@platform/rise-frontend-core';
import Geolocation, {
  GeolocationResponse,
} from '@react-native-community/geolocation';
import { useState } from 'react';
import { PermissionsAndroid, Platform } from 'react-native';

export const useGeoLocation = () => {
  const [userLocation, setUserLocation] = useState<
    { lat: number; lng: number } | undefined
  >(undefined);

  const checkLocationPermission = async () => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.check(
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
      );
      return granted;
    }
    return true;
  };

  const requestLocationPermission = async () => {
    const alreadyGranted = await checkLocationPermission();
    if (Platform.OS === 'android' && !alreadyGranted) {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.ACCESS_COARSE_LOCATION,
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
    successCb?: (geoLocation: GeolocationResponse) => void,
  ) => {
    const hasPermission = await requestLocationPermission();
    if (hasPermission) {
      Geolocation.getCurrentPosition(
        position => {
          successCb?.(position);
          setUserLocation({
            lat: position.coords.latitude,
            lng: position.coords.longitude,
          });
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
    userLocation,
  };
};
