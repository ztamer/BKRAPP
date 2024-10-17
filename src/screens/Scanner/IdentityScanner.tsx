import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Modals, Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import { useDispatch, useSelector } from 'react-redux';
import { APIS } from '@/config/endPoints';
import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { LightIcon, ScanIcon } from '@/components/atoms/Icons';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { useValifyOCR } from '@/hooks/valify/useValifyOCR';
import { getValifyTokenSelector } from '@/store/localStore/userIdentityStore/selectors';
import { Mock } from '@/__mocks__';
import { successGetScanDataAction } from '@/store/localStore/userIdentityStore/action';
import { BottomSheetModal } from '@gorhom/bottom-sheet';
import ScanConfirm from '@/components/organism/ScanConfirm/ScanConfirm';
import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import useTimeout from '@/hooks/useTimeout';
import useBlockNavigation from '@/hooks/onboarding/useBlockNavigation';

function IdentityScanner({
  navigation,
}: ApplicationScreenProps<Pages.SCANNER_SCREEN>) {
  const { gutters, layout, colors, borders } = useTheme();
  const { t } = useTranslation(['scanner', 'common']);
  const dispatch = useDispatch();
  const { releaseNavigation } = useBlockNavigation(true);
  const token = useSelector(getValifyTokenSelector);
  const onSuccess = () => {
    releaseNavigation();

    setTimeout(() => {
      navigation.replace(Pages.LOAN_SIMULATION_SCREEN, {
        isDoneScanning: true,
      });
    }, 500);
  };
  const { launchOCR } = useValifyOCR(onSuccess);
  const setTimeout = useTimeout();

  const scanConfirmRef = useRef<BottomSheetModal>(null);

  const [isLoading] = useState<boolean>(false);

  useEffect(() => {
    const hideTab = navigation.addListener('focus', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    });
    return hideTab;
  }, [navigation]);
  useEffect(() => {
    const showTab = navigation.addListener('blur', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);

  const onScanHandle = () => {
    if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
      dispatch(successGetScanDataAction(Mock.ValifyMock.userData));
      onSuccess();
    } else if (token) {
      launchOCR();
    }
  };

  const steps: StepsProp = [
    { label: t('common:identityScanner.NATIONAL_ID'), status: 'current' },
    { label: t('common:identityScanner.PERSONAL_INFO'), status: 'future' },
    { label: t('common:identityScanner.STUDENT_INFO'), status: 'future' },
  ];

  return (
    <SafeScreen title={t('common:APPLICANT_DETAILS')}>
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
                  {t('common:identityScanner.WELL_PLACE')}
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
        enableDismissOnClose
        onDismiss={() => scanConfirmRef.current?.close()}
        snapPoints={['58%']}>
        <CombinedHeaderLayout
          actionText={'For a faster process'}
          isLoading={false}
          handleClose={() => scanConfirmRef?.current?.close()}>
          <View
            style={{
              height: '100%',
              width: '100%',
            }}>
            <ScanConfirm
              onPress={() => {
                scanConfirmRef.current?.close();
                onScanHandle();
              }}
            />
          </View>
        </CombinedHeaderLayout>
      </BottomSheetContainer>
    </SafeScreen>
  );
}

export default IdentityScanner;
