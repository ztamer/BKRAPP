import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React, { useRef } from 'react';
import { BaseButton, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import {
  BankIconRequest,
  FabBadgeIcon,
  FabFileIcon,
  InfoIcon,
  LocationRequest,
} from '@/components/atoms/Icons';

import { Navigator, Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import {
  getLoanRequestSelector,
  loanSupportingDocsSelector,
} from '@/store/localStore/loanStore/selectors';
import { useSelector } from 'react-redux';
import LoanDetailsItem from './components/LoanDetails';
import { useTranslation } from 'react-i18next';
import OriginalSchoolPaymentBottomSheet from '../BottomSheets/OriginalSchoolPaymentBottomSheet';
import { BottomSheetModalMethods } from '@gorhom/bottom-sheet/lib/typescript/types';
import SupportingDocsBottomSheet from '../BottomSheets/SupportingDocsBottomSheet';
import RequestDetailsAccordion from './RequestDetailsAccordion';
import { LoanRequest } from '@/types/schemas/loan';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { formatNumber } from '@/helpers/utils';

export default function RequestDetailsLimeBranch({
  navigation,
}: {
  navigation: any;
}) {
  const { isRTL } = useLanguageOrientation();
  const { fonts, layout, gutters, colors } = useTheme();
  const { t } = useTranslation(['process', 'loan']);

  const originalSchoolPaymentRef = useRef<BottomSheetModalMethods>(null);
  const supportingDocsBottomSheetRef = useRef<BottomSheetModalMethods>(null);

  const loanRequest: LoanRequest = useSelector(getLoanRequestSelector);
  const loanSupportingDocs = useSelector(loanSupportingDocsSelector);

  const firstName: string =
    loanRequest?.iscoreDetails?.fabCustomer?.firstName ?? '';
  const amountApplied: number = loanRequest?.principalApprovedAmount ?? 0;
  const formatter = new Intl.NumberFormat('EGP');
  const amount = formatter.format(amountApplied).replaceAll(' ', ',');
  const isAddressUpdated =
    loanRequest?.iscoreDetails?.fabCustomer.customerAddList.some(
      address => address.addressType === 'UPDATED_ON_ID_ADDRESS',
    );

  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          gutters.marginHorizontal_20,
          isRTL && layout.rowReverse,
          {
            backgroundColor: '#F8EBDC',
            paddingVertical: 10,
            margin: 10,
            flexDirection: isRTL ? 'row-reverse' : 'row',
          },
        ]}>
        <BankIconRequest />
        <Text style={styles.buttonText}>
          {t('LIME_BRANCH.VISIT_BRANCH')}
          <Text style={[fonts.bold]}>
            {' '}
            {t('LIME_BRANCH.VISIT_BRANCH_LIMIT')}
          </Text>
        </Text>
      </View>

      <View style={styles.container}>
        <View style={styles.congratulationContainer}>
          <View style={[layout.col, gutters.rowGap_20]}>
            <Text
              style={[
                fonts.size_20,
                fonts.bold,
                {
                  lineHeight: moderateScale(28),
                  textAlign: isRTL ? 'right' : 'left',
                },
              ]}>
              {t('LIME_BRANCH.CONGRATULATIONS', { firstName })}
            </Text>

            <Text
              style={[
                fonts.size_16,
                { color: '#565656', textAlign: isRTL ? 'right' : 'left' },
              ]}>
              {t('LIME_BRANCH.APPROVED_LOAN_AMOUNT')}
            </Text>
          </View>

          <View
            style={[isRTL ? layout.rowReverse : layout.row, { marginTop: -5 }]}>
            <Text style={[fonts.size_40, fonts.bold]}>
              {formatNumber(amountApplied)}
              <Text style={[fonts.size_20, fonts.bold]}> {t('loan:EGP')}</Text>
            </Text>

            <ImageVariant
              source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
              resizeMode={'contain'}
              style={[
                {
                  position: 'absolute',
                  top: moderateScale(-20),
                  height: 80,
                  width: 100,
                  zIndex: -99,
                },
                isRTL
                  ? {
                      left: moderateScale(-15),
                      transform: [{ scaleX: -1 }],
                    }
                  : {
                      right: moderateScale(-15),
                    },
              ]}
            />
          </View>
        </View>

        <Text
          style={[
            fonts.size_16,
            {
              lineHeight: moderateScale(24),
              color: '#565656',
              textAlign: isRTL ? 'right' : 'left',
            },
            gutters.marginHorizontal_10,
          ]}>
          {t('LIME_BRANCH.VISIT_BRANCH_WITH_DOCS')}
        </Text>

        <View style={styles.documentContainerStyle}>
          <View style={[styles.documentStyle, isRTL && layout.rowReverse]}>
            <FabBadgeIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              {t('LIME_BRANCH.VALID_NATIONAL_ID')}
            </Text>
          </View>

          <View style={[styles.documentStyle, isRTL && layout.rowReverse]}>
            <FabFileIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              {t('LIME_BRANCH.SCHOOL_PAYMENT_REQUEST')}
            </Text>
            <TouchableOpacity
              onPress={() => {
                originalSchoolPaymentRef?.current?.present();
              }}
              style={{ alignSelf: 'center' }}>
              <InfoIcon height={15} width={15} color={colors.primary} />
            </TouchableOpacity>
          </View>

          {loanRequest?.iscoreDetails?.isDelinquent && (
            <View style={[styles.documentStyle, isRTL && layout.rowReverse]}>
              <FabFileIcon style={{ height: 24, width: 24 }} />
              <Text style={[fonts.bold, fonts.size_16]}>
                {t('LIME_BRANCH.PROOF_OF_PAYMENT')}
              </Text>
            </View>
          )}
          {isAddressUpdated && (
            <View style={[styles.documentStyle, isRTL && layout.rowReverse]}>
              <FabFileIcon style={{ height: 24, width: 24 }} />
              <Text style={[fonts.bold, fonts.size_16]}>
                {t('LIME_BRANCH.PROOF_OF_RESIDENCY')}
              </Text>
            </View>
          )}

          {loanSupportingDocs?.length !== 0 && (
            <View style={[styles.documentStyle, isRTL && layout.rowReverse]}>
              <FabFileIcon style={{ height: 24, width: 24 }} />
              <Text style={[fonts.bold, fonts.size_16]}>
                {t('LIME_BRANCH.LOAN_SUPPORTING_DOCS_MODAL.title')}
              </Text>
              <TouchableOpacity
                onPress={() => {
                  supportingDocsBottomSheetRef?.current?.present();
                }}
                style={{ alignSelf: 'center' }}>
                <InfoIcon height={15} width={15} color={colors.primary} />
              </TouchableOpacity>
            </View>
          )}
        </View>
      </View>
      <View
        style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
      />

      <LoanDetailsItem
        separator={
          <View
            style={[
              layout.fullWidth,
              { height: 4, backgroundColor: '#DEEBED' },
              gutters.marginTop_15,
            ]}
          />
        }
      />

      <RequestDetailsAccordion />

      {loanSupportingDocs?.length !== 0 && (
        <View
          style={[
            layout.fullWidth,
            { height: 4, backgroundColor: '#DEEBED' },
            gutters.marginTop_15,
          ]}
        />
      )}

      <SupportingDocs />

      <View style={[layout.fullWidth, layout.center, gutters.marginTop_30]}>
        <BaseButton
          labelStyle={{ color: '#C3D72D' }}
          type={'darkPrimary'}
          leftIcon={<LocationRequest />}
          width={moderateScale(350)}
          onPress={() => {
            navigation.navigate(Navigator.PROFILE, {
              screen: Pages.BRANCH_LOCATOR_SCREEN,
            });
          }}
          label={t('LIME_BRANCH.FIND_NEAREST_BRANCH')}
        />
      </View>

      <Spacer height={moderateScale(100)} />
      <OriginalSchoolPaymentBottomSheet ref={originalSchoolPaymentRef} />
      <SupportingDocsBottomSheet ref={supportingDocsBottomSheetRef} />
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
    alignItems: 'center',
    backgroundColor: '#FCEAD8',
    padding: moderateScale(7),
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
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
});
