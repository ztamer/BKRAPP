import { View, ScrollView, StyleSheet, Platform } from 'react-native';
import React from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';
import { WaitingIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import LoanDetailsItem from './components/LoanDetails';
import RequestDetailsItem from './components/RequestDetailsItem';
import { useTranslation } from 'react-i18next';
import AccordionWithButton from '@/components/organism/AccordionWithButton';
import { BaseText, TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

export default function SupportingDocumentsUnderReview() {
  const { isRTL } = useLanguageOrientation();
  const { layout, gutters } = useTheme();
  const { t } = useTranslation('process');

  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          {
            backgroundColor: '#DEEBED',
            padding: 12,
          },
          isRTL && layout.rowReverse,
        ]}>
        <WaitingIcon />
        <BaseText variant={TextVariant.XM} style={{ lineHeight: 24 }}>
          {t('ASSESSMENT_PRE_APPROVED_AMOUNT.title')}
        </BaseText>
      </View>
      <LoanDetailsItem />
      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />
      <AccordionWithButton
        label={t('ASSESSMENT_PRE_APPROVED_AMOUNT.REQUEST_DETAILS_TITLE')}
        customStyles={[
          gutters.paddingVertical_30,
          gutters.paddingHorizontal_20,
        ]}>
        <RequestDetailsItem customStyles={[gutters.marginTop_12]} />
      </AccordionWithButton>

      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <SupportingDocs />
      <Spacer height={moderateScale(100)} />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  container: {
    padding: moderateScale(10),
    flexDirection: 'column',
    gap: moderateScale(15),
  },
  congratulationContainer: {
    backgroundColor: 'white',
    flexDirection: 'column',
    marginHorizontal: moderateScale(10),
    gap: moderateScale(15),
    padding: moderateScale(15),
    borderRadius: moderateScale(20),
    ...Platform.select({
      ios: {
        shadowColor: '#F8FCFC',
        shadowOffset: { width: 0, height: 4 },
        shadowOpacity: 0.15,
        shadowRadius: 8,
      },
      android: {
        elevation: 5,
      },
    }),
  },
  boxContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
  },
  card: {
    width: '100%',
  },
  header: {
    fontSize: 18,
    fontWeight: 'bold',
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
  buttonContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: '#FCEAD8',
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
    marginHorizontal: moderateScale(20),
  },
  icon: {
    marginRight: 10,
    marginLeft: 5,
  },
  buttonText: {
    fontSize: 15,
    color: '#333',
    flex: 1,
  },
  documentContainerStyle: {
    marginHorizontal: moderateScale(10),
    gap: moderateScale(10),
    marginBottom: 20,
  },
  documentStyle: {
    flexDirection: 'row',
    gap: moderateScale(10),
  },
  containerDetails: {
    backgroundColor: '#fff',
    padding: 15,
    borderRadius: 10,
    shadowColor: '#000',
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 5,
    margin: 15,
  },
  headerDetails: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 15,
  },
  headerText: {
    fontSize: 18,
    fontWeight: 'bold',
  },
  editButton: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  editText: {
    color: '#005F6A',
    fontWeight: 'bold',
    marginRight: 5,
  },
  details: {
    marginTop: 10,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },
  labelDetails: {
    color: '#666',
    fontSize: 16,
  },
  valueDetails: {
    fontSize: 16,
    fontWeight: 'bold',
  },
  labelWithIcon: {
    fontSize: 16,
    color: '#666',
    flexDirection: 'row',
    alignItems: 'center',
  },
});
