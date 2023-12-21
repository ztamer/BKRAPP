import { I18nManager, Linking, Platform } from 'react-native';
import RNRestart from 'react-native-restart';

export const isRTL = I18nManager.isRTL;
export const isIOS = Platform.OS === 'ios';
export const arrayOfNumbers = (length: number) =>
  Array.from({ length }, (_, i) => i);
export const clamp = (val: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, val));
export const restartApp = () => RNRestart.restart();

export const capitalizeFirstLetter = (val: string): string => {
  return val.charAt(0).toUpperCase() + val.slice(1);
};

export const call = async (number: number | string) => {
  let phoneNumber = `tel:${number}`;
  const isValid = await Linking.canOpenURL(phoneNumber);
  if (isValid)
    try {
      await Linking.openURL(phoneNumber);
    } catch (err) {
      console.log(err);
    }
};

/**
 * @param {Record<string, any>[]} arr
 * @return{Record<string,any>}
 */
export const toObject = (arr: Record<string, any>[]) =>
  arr.reduce((a, b) => ({ ...a, ...b }), {});

export function findElementByKey<T>(
  array: T[],
  keyToFind: string,
  keyName: keyof T,
): T | undefined {
  return array.find(elem => elem[keyName] === keyToFind);
}
