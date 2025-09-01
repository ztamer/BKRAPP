import { View, Text, StyleSheet, StyleProp, ViewStyle } from 'react-native';
import React from 'react';
import { useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next'; // Import i18n hook
import i18next from 'i18next';
import { getLoanRequestSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const RequestDetailsItem = ({
  customStyles,
}: {
  customStyles?: StyleProp<ViewStyle>;
}) => {
  const { isRTL } = useLanguageOrientation();
  const { t } = useTranslation('process');
  const { layout } = useTheme();

  const currentLoanRequest = useSelector(getLoanRequestSelector);

  const formatDate = (date: any) => {
    if (!date) {
      return '';
    }

    let finalDate;

    if (date?.split(' ')?.length === 2) {
      finalDate = date?.split(' ')[0];
    } else {
      finalDate = date;
    }

    //eslint-disable-next-line no-unsafe-optional-chaining
    const [month, day, year] = finalDate?.split('/').map(Number);

    //eslint-disable-next-line @typescript-eslint/no-unsafe-argument
    const dateObject = new Date(year, month - 1, day);

    const options: any = { day: 'numeric', month: 'short', year: 'numeric' };

    // Use i18next.language for locale
    const locale = (typeof i18next !== 'undefined' && i18next.language === 'ar') ? 'ar-EG' : 'en-US';
    const formattedDate = dateObject?.toLocaleDateString(locale, options);

    return formattedDate;
  };

  return (
    <View style={[styles.card, customStyles]}>
      <View style={[styles.detailRow, isRTL && layout.rowReverse]}>
        <Text style={styles.label}>{t('requestDetails.schoolName')}</Text>
        <Text style={styles.value}>
          {isRTL
            ? currentLoanRequest?.financeApplicants?.[0]?.academicLevel
                ?.merchantBranch?.displayNameAr
            : currentLoanRequest?.financeApplicants?.[0]?.academicLevel
                ?.merchantBranch?.displayNameEn}
        </Text>
      </View>
      <View style={[styles.detailRow, isRTL && layout.rowReverse]}>
        <Text style={styles.label}>{t('requestDetails.studentName')}</Text>
        <Text style={styles.value}>
          {
            currentLoanRequest?.financeApplicants?.[0]?.applicant
              ?.dependent_first_name
          }{' '}
          {
            currentLoanRequest?.financeApplicants?.[0]?.applicant
              ?.dependent_last_name
          }
        </Text>
      </View>
      <View style={[styles.detailRow, isRTL && layout.rowReverse]}>
        <Text style={styles.label}>
          {t('requestDetails.currentStudentGrade')}
        </Text>
        <Text style={styles.value}>
          {isRTL
            ? currentLoanRequest?.financeApplicants?.[0]?.academicLevel
                ?.academicYear?.nameAr
            : currentLoanRequest?.financeApplicants?.[0]?.academicLevel
                ?.academicYear?.nameEn}
        </Text>
      </View>
      <View style={[styles.detailRow, isRTL && layout.rowReverse]}>
        <Text style={styles.label}>{t('requestDetails.applicationDate')}</Text>
        <Text style={styles.value}>
          {formatDate(currentLoanRequest?.createdDate)}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '100%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
    marginBottom: 15,
  },
  detailRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 10,
  },
  label: {
    fontSize: 16,
    color: '#666',
  },
  value: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#333',
  },
});

export default RequestDetailsItem;
