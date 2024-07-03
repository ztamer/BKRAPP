import { useState } from 'react';
import { ActivityIndicator, View } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';

import { useSelector } from 'react-redux';
import { APIS } from '@/config/endPoints';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { LightIcon } from '@/components/atoms/Icons';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';
import { useValifyOCR } from '@/hooks/valify/useValifyOCR';
import { getValifyTokenSelector } from '@/store/localStore/userIdentityStore/selectors';

function IdentityScanner({
  navigation,
}: ApplicationScreenProps<Pages.SCANNER_SCREEN>) {
  const { gutters, layout, colors, borders } = useTheme();
  const [isLoading] = useState<boolean>(false);
  const { t } = useTranslation(['scanner']);
  const token = useSelector(getValifyTokenSelector);

  const { launchOCR } = useValifyOCR(navigation);

  const onScanHandle = () => {
    if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
      navigation.navigate(Pages.USER_INFORMATION_SCREEN);
    } else if (token) {
      void launchOCR();
    }
  };
  const steps: StepsProp = [
    { label: 'National ID', status: 'current' },
    { label: 'Personal info', status: 'future' },
    { label: 'Children details', status: 'future' },
  ];
  return (
    <SafeScreen title={'Loan request'} displayBackIcon>
      {isLoading ? (
        <View style={[layout.flex_1, layout.justifyCenter]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          <Stepper steps={steps} />
          <View style={[gutters.marginVertical_20, gutters.rowGap_18]}>
            <BaseText
              variant={TextVariant.H2}
              color={'primary'}
              weight={TextWeight.Bold}
              textAlign={'left'}>
              {t('scanner:subtitle')}
            </BaseText>
            <View
              style={[
                layout.row,
                layout.justifyStart,
                gutters.columnGap_20,
                borders.rounded_4,
                gutters.paddingVertical_12,
                { backgroundColor: colors.warning },
              ]}>
              <LightIcon style={gutters.marginHorizontal_12} />
              <BaseText variant={TextVariant.M}>
                Make sure you re in a well lit place
              </BaseText>
            </View>
            <BaseButton
              style={[borders.rounded_24, gutters.marginHorizontal_20]}
              onPress={onScanHandle}
              label={t('scanner:subtitle')}
              width={moderateScale(320)}
              height={moderateScale(55)}
            />
          </View>
        </>
      )}
    </SafeScreen>
  );
}
export default IdentityScanner;
