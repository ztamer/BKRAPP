/* eslint-disable no-useless-escape */
import moment from 'moment-timezone';
import { Linking, Platform } from 'react-native';
import RNRestart from 'react-native-restart';
import i18n from '../translations';
import { CURRENCY } from '@/enums/Currencies';
import { Languages } from '@/enums/Languages';
import { LoggerService } from '@platform/rise-frontend-core';
import { PERMISSIONS, RESULTS, check, request } from 'react-native-permissions';

const MOBILE_NUMBER_REGEX = /^01[0125][0-9]{8}$/;
export const isIOS = Platform.OS === 'ios';
export const arrayOfNumbers = (length: number) =>
  Array.from({ length }, (_, i) => i);
export const clamp = (val: number, min = 0, max = 1) =>
  Math.max(min, Math.min(max, val));
export const restartApp = () => RNRestart.restart();

export const getNestedObject = <T>(nestedObj: T, pathArr: string[]): any => {
  return pathArr.reduce(
    (obj: any, key: string) =>
      obj && obj[key] !== 'undefined' ? obj[key] : undefined,
    nestedObj,
  );
};

export const capitalizeFirstLetter = (val: string): string => {
  return val.charAt(0).toUpperCase() + val.slice(1);
};

export const call = async (number: number | string) => {
  const phoneNumber = `tel:${number}`;
  const isValid = await Linking.canOpenURL(phoneNumber);
  if (isValid)
    try {
      await Linking.openURL(phoneNumber);
    } catch (err) {
      console.error(err);
    }
};
export const formatDate = (inputDate: string) => {
  // Split the input date based on "/"
  const dateParts = inputDate.split('/');
  const today = new Date();

  // Destructure dateParts with default values
  const [year = today.getFullYear().toString(), month = '01', day = '01'] =
    dateParts;

  const paddedMonth = month.padStart(2, '0');
  const paddedDay = day.padStart(2, '0');

  // Return the formatted date as MM/DD/YYYY
  return `${paddedMonth}/${paddedDay}/${year}`;
};

export const formatTimeStamp = (timestamp: number, isRTL?: boolean) => {
  return moment(timestamp)
    .locale(isRTL ? Languages.AR : Languages.EN)
    .format('DD MMM YYYY');
};

export const generateRandomString = (length: number) => {
  const characters = '0123456789';
  const charactersLength = characters.length;

  const randomIndices = arrayOfNumbers(length).map(() => {
    return Math.floor(Math.random() * charactersLength);
  });

  return randomIndices.map(index => characters.charAt(index)).join('');
};
export const checkMobileNumberValidity = (mobile: string): boolean => {
  return MOBILE_NUMBER_REGEX.test(mobile);
};
export const getTimezone = () => {
  try {
    const timezone =
      Platform.OS === 'ios' ? moment.tz.guess() : moment.tz.guess(true);
    return timezone;
  } catch (error) {
    console.error('Error getting timezone:', error);
    return null;
  }
};
export const generateRandomPhoneNumber = (): string => {
  const attempts = 0;
  let formattedNumber = '';

  // Make a maximum of 120 attempts to generate a valid phone number
  while (attempts + 1 < 120 && !checkMobileNumberValidity(formattedNumber)) {
    // Generate random digits for the phone number
    const randomNumber = generateRandomString(9); // Assuming 10 digits for simplicity

    // Format the random digits based on the regex pattern
    formattedNumber = `01${randomNumber}`;
  }

  return checkMobileNumberValidity(formattedNumber) ? formattedNumber : '';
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

export function maskEmail(email?: string) {
  if (!email) return '';
  const [local, domain] = email.split('@');
  return local.length <= 2
    ? email
    : `${local[0]}${'*'.repeat(local.length - 2)}${local.slice(-1)}@${domain}`;
}

export function maskPhoneNumber(phoneNumber?: string) {
  if (!phoneNumber) return '';
  return '*'.repeat(Math.floor(phoneNumber.length / 2)) + phoneNumber.slice(-4);
}

export function formatCurrency(
  amount: number | undefined | null,
  hideCurrency?: boolean,
) {
  try {
    if (typeof amount !== 'number') return 'N/A';
    return new Intl.NumberFormat(i18n.language, {
      style: hideCurrency ? 'decimal' : 'currency',
      currency: CURRENCY.EGP,
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(Math.floor(amount));
  } catch (error) {
    console.error('error formatCurrency ', error);
    return amount;
  }
}

export function formatNumberStandard(amount: number) {
  try {
    return new Intl.NumberFormat('en', {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch (error) {
    console.error('error formatNumber ', error);
    return amount;
  }
}

export function formatNumber(amount: number) {
  try {
    return new Intl.NumberFormat(i18n.language, {
      style: 'decimal',
      minimumFractionDigits: 0,
      maximumFractionDigits: 0,
    }).format(amount);
  } catch (error) {
    console.error('error formatNumber ', error);
    return amount;
  }
}

type ExtractedParts = {
  prefix: string;
  number: number;
};

const extractParts = (str: string): ExtractedParts => {
  const match = str.match(/^(\D+)(\d+)?$/);
  return {
    prefix: match?.[1]?.trim() || '',
    number: parseInt(match?.[2] || '0', 10),
  };
};
//Helper function that compare string based on the string part and the number part ex: Grade 1, Grade 2
export const sortByPrefixAndNumber = (a: string, b: string): number => {
  const partA = extractParts(a);
  const partB = extractParts(b);

  const prefixComparison = partA.prefix.localeCompare(partB.prefix);
  if (prefixComparison !== 0) return prefixComparison;

  return partA.number - partB.number;
};

/**
 * use whenever u want to compare egyptian written arabic values to normal arabic (exp. governorates)
 * @param value string
 * @returns string
 */
export function normalizeArabicString(value: unknown) {
  if (typeof value !== 'string') {
    return value;
  }
  return value
    .replace(/(ّ)?(َ)?(ً)?(ُ)?(ٌ)?(ِ)?(ٍ)?(~)?(ْ)?/g, '')
    .replace(/ئ/g, 'ى')
    .replace(/ي/g, 'ى')
    .replace(/ؤ/g, 'و')
    .replace(/أ/g, 'ا')
    .replace(/إ/g, 'ا')
    .replace(/ٱ/g, 'ا')
    .replace(/آ/g, 'ا')
    .replace(/ة/g, 'ه')
    .replace(/(^\h*)|(\h*$)|\u00A0/g, '')
    .replace(/\s+/g, ' ')
    .replace(/[!.,?!٫؛؟٬]+/g, ' ')
    .trim();
}

export const requestCameraPermission = async () => {
  try {
    const cameraPermissionStatus = await check(
      Platform.OS === 'android'
        ? PERMISSIONS.ANDROID.CAMERA
        : PERMISSIONS.IOS.CAMERA,
    );
    if (cameraPermissionStatus === RESULTS.GRANTED) {
      LoggerService.log('Camera permission already granted');
    } else if (cameraPermissionStatus === RESULTS.DENIED) {
      const requestResult = await request(
        Platform.OS === 'android'
          ? PERMISSIONS.ANDROID.CAMERA
          : PERMISSIONS.IOS.CAMERA,
      );
      if (requestResult === RESULTS.GRANTED) {
        LoggerService.log('Camera permission granted after request');
      } else {
        LoggerService.log('Camera permission denied after request');
      }
    } else {
      LoggerService.log('Camera permission status:', cameraPermissionStatus);
    }
  } catch (error) {
    console.error('Error requesting camera permission:', error);
  }
};
