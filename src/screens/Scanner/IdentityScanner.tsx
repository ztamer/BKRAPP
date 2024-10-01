import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { BottomSheetContainer, SafeScreen } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Modals, Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { APIS } from '@/config/endPoints';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon, LightIcon, ScanIcon } from '@/components/atoms/Icons';
import { Spacer, Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { useValifyOCR } from '@/hooks/valify/useValifyOCR';
import { getValifyTokenSelector } from '@/store/localStore/userIdentityStore/selectors';
import { Mock } from '@/__mocks__';
import { successGetScanDataAction } from '@/store/localStore/userIdentityStore/action';
import useBlockNavigation from '@/hooks/useBlockNavigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import ScanConfirm from '@/components/organism/ScanConfirm/ScanConfirm';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import useTimeout from '@/hooks/useTimeout';

function IdentityScanner({
  navigation,
}: ApplicationScreenProps<Pages.SCANNER_SCREEN>) {
  const { gutters, layout, colors, borders } = useTheme();
  const { t } = useTranslation(['scanner']);
  const dispatch = useDispatch();
  const { blockNavigation, releaseNavigation } = useBlockNavigation(true);
  const token = useSelector(getValifyTokenSelector);
  const { launchOCR } = useValifyOCR(navigation);
  const setTimeout = useTimeout();

  const scanConfirmRef = useRef<BottomSheetModal>(null);

  const [isLoading] = useState<boolean>(false);

  useEffect(() => {
    blockNavigation();

    navigation.getParent()?.setOptions({
      tabBarStyle: {
        display: 'none',
      },
    });

    return () =>
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
  }, []);

  const onScanHandle = () => {
    releaseNavigation();

    setTimeout(() => {
      if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
        dispatch(successGetScanDataAction(Mock.ValifyMock.userData));
        navigation.replace(Pages.LOAN_SIMULATION_SCREEN, {
          isDoneScanning: true,
        });
      } else if (token) {
        launchOCR();
      }
    }, 500);
  };

  const steps: StepsProp = [
    { label: 'National ID', status: 'current' },
    { label: 'Personal info', status: 'future' },
    { label: 'Applicant info', status: 'future' },
  ];

  return (
    <SafeScreen title={'Loan request'}>
      {isLoading ? (
        <View style={[layout.flex_1, layout.center]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <View style={(gutters.paddingHorizontal_15, layout.flex_1)}>
          <View style={{ paddingHorizontal: 20 }}>
            <Stepper steps={steps} />
          </View>
          <View style={[gutters.marginVertical_20]}>
            <View style={[gutters.marginHorizontal_18, gutters.rowGap_10]}>
              <BaseText variant={TextVariant.H1} textAlign={'left'}>
                {t('scanner:subtitle')}
              </BaseText>
              <BaseText
                variant={TextVariant.M}
                color={'gray200'}
                textAlign={'left'}>
                {t('scanner:description')}
              </BaseText>
              <View
                style={[
                  layout.row,
                  layout.justifyStart,
                  borders.rounded_12,
                  gutters.paddingVertical_12,
                  gutters.marginTop_20,
                  { backgroundColor: colors.primaryLight100 },
                ]}>
                <LightIcon style={gutters.marginHorizontal_12} />
                <BaseText variant={TextVariant.M}>
                  Make sure you&apos;re in a well-lit place.
                </BaseText>
              </View>
            </View>
          </View>

          <View
            style={[
              gutters.marginBottom_40,
              {
                flex: 1,
                justifyContent: 'flex-end',
                alignItems: 'center',
              },
            ]}>
            <BaseButton
              type={'darkPrimary'}
              style={[borders.rounded_24, gutters.marginHorizontal_10]}
              onPress={() => {
                scanConfirmRef.current?.present();
              }}
              label={t('scanner:scanBtn')}
              width={moderateScale(320)}
              height={moderateScale(55)}
              labelStyle={[{ color: '#C3D72D' }]}
              withShadow
              leftIcon={
                <ScanIcon
                  width={moderateScale(18)}
                  height={moderateScale(18)}
                />
              }
            />
          </View>
        </View>
      )}

      <BottomSheetContainer
        name={Modals.SCAN_CONFIRM}
        ref={scanConfirmRef}
        handleComponent={() => null}
        enableDismissOnClose
        onDismiss={() => scanConfirmRef.current?.close()}
        snapPoints={['60%']}>
        <BottomSheetView
          style={{
            paddingHorizontal: moderateScale(20),
            paddingVertical: moderateScale(10),
          }}>
          <View
            style={{
              height: '100%',
              width: '100%',
              paddingVertical: moderateScale(20),
            }}>
            <View
              style={{
                flexDirection: 'row',
                justifyContent: 'space-between',
                alignItems: 'center',
              }}>
              <BaseText variant={TextVariant.XL} weight={TextWeight.Bold}>
                For a faster process
              </BaseText>
              <CloseIcon
                height={moderateScale(20)}
                width={moderateScale(20)}
                onPress={() => {
                  scanConfirmRef.current?.close();
                }}
              />
            </View>
            <Spacer height={moderateScale(10)} />
            <ScanConfirm
              onPress={() => {
                scanConfirmRef.current?.close();
                onScanHandle();
              }}
            />
          </View>
        </BottomSheetView>
      </BottomSheetContainer>
    </SafeScreen>
  );
}

export default IdentityScanner;
