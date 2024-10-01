import { View, Text, ScrollView, StyleSheet, Platform } from 'react-native';
import React from 'react';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import { WaitingIcon } from '@/components/atoms/Icons';

import { Spacer } from '@/components/molecules';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import LoanDetailsItem from './components/LoanDetails';
import RequestDetailsItem from './components/RequestDetailsItem';
import { useTranslation } from 'react-i18next';
import { isRTL } from '@/helpers/utils';

export default function SupportingDocumentsUnderReview() {
  const { layout, gutters } = useTheme();

  const { t } = useTranslation('process');
  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          {
            backgroundColor: '#DEEBED',
            paddingVertical: 10,
            margin: 10,
          },
          isRTL && layout.rowReverse,
        ]}>
        <WaitingIcon />
        <Text style={styles.buttonText}>
          {t('ASSESSMENT_POOR_ISCORE.title')}
        </Text>
      </View>
      <LoanDetailsItem />
      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />
      <View style={[gutters.marginHorizontal_20, gutters.marginVertical_10]}>
        <View style={[styles.headerDetails, isRTL && layout.rowReverse]}>
          <Text style={[styles.headerText, gutters.marginBottom_30]}>
            {t('ASSESSMENT_POOR_ISCORE.REQUEST_DETAILS_TITLE')}
          </Text>
        </View>
        <RequestDetailsItem />
      </View>

      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <View style={[gutters.marginHorizontal_15]}>
        <SupportingDocs />
      </View>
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
    padding: moderateScale(7),
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: moderateScale(25),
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
