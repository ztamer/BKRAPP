import dayjs from 'dayjs';
import customParseFormat from 'dayjs/plugin/customParseFormat';
import localizedFormat from 'dayjs/plugin/localizedFormat';
import utc from 'dayjs/plugin/utc';
import timezone from 'dayjs/plugin/timezone';
import duration from 'dayjs/plugin/duration';
import { clamp } from '@/helpers/utils';
import { Languages } from '@/enums/Languages';
import preParsePostFormat from 'dayjs/plugin/preParsePostFormat';
import i18next from 'i18next';

require('dayjs/locale/ar');
require('dayjs/locale/en');

dayjs.extend(customParseFormat);
dayjs.extend(localizedFormat);
dayjs.extend(preParsePostFormat);
dayjs.extend(duration);
dayjs.extend(utc);
dayjs.extend(timezone);

const isRTL = i18next.language === Languages.AR;
const defaultFormat = isRTL ? 'YYYY/MM/DD' : 'DD/MM/YYYY'; // Output: "24/07/2023"
const defaultFormatWithTime = isRTL
  ? 'YYYY/MM/DD - HH:mm'
  : 'DD/MM/YYYY - hh:mm A';
export const today = dayjs(); // today
export const yesterday = today.add(-1, 'day'); // today

export const calculateAge = (
  dateOfBirth: Date,
): {
  years: number;
  months: number;
} => {
  const birthDate = dayjs(dateOfBirth);
  const years = clamp(today.diff(birthDate, 'years'), 0, 120);
  const months = clamp(today.diff(birthDate, 'months') - years * 12, 1, 11);
  return { years, months };
};

export const getDefaultDate = (date: dayjs.ConfigType) =>
  dayjs(date)
    .utc()
    .locale(isRTL ? Languages.AR : Languages.EN)
    .format(defaultFormat);
export const getDefaultDateWithTime = (date: dayjs.ConfigType) => {
  const tz = dayjs.tz.guess();
  const currentTime = dayjs(date).toISOString();
  return dayjs
    .tz(currentTime, tz)
    .locale(isRTL ? Languages.AR : Languages.EN)
    .format(defaultFormatWithTime);
};
export const getDatesBetween = (
  startDate: dayjs.ConfigType,
  endDate: dayjs.ConfigType,
) => {
  const datesArray: string[] = [];
  let currentDate = dayjs(startDate);

  while (currentDate.isBefore(endDate) || currentDate.isSame(endDate, 'day')) {
    datesArray.push(currentDate.format(defaultFormat));
    currentDate = currentDate.add(1, 'day');
  }

  return datesArray;
};

export const isDateValid = (date: string) => dayjs(date).isValid();
export const isDateRangeValid = (
  startDate?: string,
  endDate?: string,
): boolean => {
  if (startDate && endDate) {
    return isDateValid(startDate) && isDateValid(endDate);
  }
  return (!startDate && !endDate) || (startDate === '' && endDate === '');
};
export const LastCheckupDate = (date: string) => {
  return dayjs(date).format('D MMM');
};
export const getEndOfDay = (date: string) =>
  dayjs(date).endOf('day').toISOString();
export const getStartOfDay = (date: string) =>
  dayjs(date).startOf('day').toISOString();

/**
 * Formats a date based on the provided locale using Day.js.
 * @param date - The date to format (string, Date, or number).
 * @param _isRTL - If true, formats the date in Arabic (ar-eg); otherwise, in English (en-us).
 * @param customFormat - Optional custom format string. Defaults to 'DD MMM YYYY'.
 * @returns The formatted date string.
 */
export const formatDateWithLocale = (
  date: string | Date | number,
  _isRTL: boolean,
  customFormat?: string,
): string => {
  try {
    const locale = _isRTL ? Languages.AR : Languages.EN;

    return dayjs(date)
      .locale(locale)
      .format(customFormat ?? 'DD MMM YYYY');
  } catch (error) {
    console.error('Error formatting date: ', error);
    return dayjs(date).format('DD MMM YYYY');
  }
};
