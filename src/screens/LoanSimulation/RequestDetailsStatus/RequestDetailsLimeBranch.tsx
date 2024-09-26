import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  Platform,
  TouchableOpacity,
} from 'react-native';
import React, { useRef } from 'react';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { moderateScale } from '@/helpers/dim';
import { useTheme } from '@/theme';

import {
  BankIconRequest,
  FabBadgeIcon,
  FabFileIcon,
  InfoIcon,
  LocationRequest,
} from '@/components/atoms/Icons';

import { Pages } from '@/enums/Pages';
import { Spacer } from '@/components/molecules';
import RequestDetailsItem from './components/RequestDetailsItem';
import SupportingDocs from '../SupportingDocs/SupportingDocs';
import {
  getLoanRequestSelector,
  loanSupportingDocsSelector,
} from '@/store/localStore/loanStore/selectors';
import { useSelector } from 'react-redux';
import LoanDetailsItem from './components/LoanDetails';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import { useTranslation } from 'react-i18next';

export default function RequestDetailsLimeBranch({
  navigation,
}: {
  navigation: any;
}) {
  const { fonts, layout, gutters } = useTheme();
  const loanRequest = useSelector(getLoanRequestSelector);
  const loanSupportingDocs = useSelector(loanSupportingDocsSelector);
  const ref = useRef<BottomSheetModal>();
  const { t } = useTranslation();

  const firstName: string =
    loanRequest?.iscoreDetails?.fabCustomer?.firstName ?? '';
  const amountApplied: number = loanRequest?.principalApprovedAmount ?? 0;

  const formatter = new Intl.NumberFormat('EGP');

  const amount = formatter.format(amountApplied).replaceAll(' ', ',');

  return (
    <ScrollView>
      <View
        style={[
          styles.buttonContainer,
          {
            backgroundColor: '#F8EBDC',
            paddingVertical: 10,
            margin: 10,
          },
        ]}>
        <BankIconRequest />
        <Text style={styles.buttonText}>
          Visit nearest Lime branch{' '}
          <Text style={[fonts.bold]}>within 30 days.</Text>
        </Text>
      </View>

      <View style={styles.container}>
        <View style={styles.congratulationContainer}>
          <Text
            style={[
              fonts.size_20,
              fonts.bold,
              { lineHeight: moderateScale(28) },
            ]}>
            {`Congratulations, ${firstName}! Your loan has been approved!`}
          </Text>

          <Text style={[fonts.size_16, { color: '#565656' }]}>
            Approved loan amount
          </Text>
          <View style={[layout.row]}>
            <Text style={[fonts.size_40, fonts.bold]}>
              {amount}
              <Text style={[fonts.size_20, fonts.bold]}> EGP</Text>
            </Text>
            <ImageVariant
              source={require('@/__mocks__/images/calculator/calculatorIllustration.png')}
              resizeMode={'contain'}
              style={[
                {
                  position: 'absolute',
                  right: moderateScale(-15),
                  top: moderateScale(-20),
                  height: 80,
                  width: 100,
                  zIndex: -99,
                },
              ]}
            />
          </View>
        </View>

        <Text
          style={[
            fonts.size_16,
            { lineHeight: moderateScale(24), color: '#565656' },
            gutters.marginHorizontal_10,
          ]}>
          Please visit the nearest Lime branch{' '}
          <Text style={[fonts.bold]}>before 20 Oct. </Text>
          with the following documents:
        </Text>

        <View style={styles.documentContainerStyle}>
          <View style={styles.documentStyle}>
            <FabBadgeIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              Valid personal National ID
            </Text>
          </View>
          <View style={styles.documentStyle}>
            <FabFileIcon style={{ height: 24, width: 24 }} />
            <Text style={[fonts.bold, fonts.size_16]}>
              Original school payment request
            </Text>
            <TouchableOpacity
              onPress={() => {
                ref?.current?.present();
              }}
              style={{ alignSelf: 'center' }}>
              <InfoIcon height={15} width={15} />
            </TouchableOpacity>
          </View>
        </View>

        <View
          style={[layout.fullWidth, { height: 4, backgroundColor: '#DEEBED' }]}
        />

        <LoanDetailsItem />

        <View
          style={[
            layout.fullWidth,
            { height: 4, backgroundColor: '#DEEBED' },
            gutters.marginTop_15,
          ]}
        />
      </View>

      <RequestDetailsItem isAccordion />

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
            navigation.navigate(Pages.BRANCH_LOCATOR_SCREEN);
          }}
          label={'Find Nearest Branch'}
        />
      </View>

      <Spacer height={moderateScale(100)} />

      <BottomSheetContainer
        name={'SCHOOL_REQUEST_PAYMENT'}
        ref={ref}
        enableDismissOnClose
        onDismiss={() => ref?.current?.close()}
        snapPoints={['25%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            headerTextStyle={{ fontSize: moderateScale(20) }}
            handleClose={() => {
              ref?.current?.close();
            }}
            actionText={t('Original school payment req.')}>
            <View
              style={[
                gutters.paddingHorizontal_10,
                layout.justifyBetween,
                gutters.rowGap_15,
                { height: '85%' },
              ]}>
              <View>
                <BaseText color={'gray500'} style={fonts.size_16}>
                  {t(
                    'Original school payment request is the proof of student enrollment in school.',
                  )}
                </BaseText>
              </View>
            </View>
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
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
    marginVertical: moderateScale(15),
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
