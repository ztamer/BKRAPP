import { ImageVariant, BaseText, BaseButton } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { Spacer } from '@/components/molecules';
import { Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { navigationRef } from '@/navigators/utils';
import { useTheme } from '@/theme';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';

const EmptyLoansList = () => {
  const { t } = useTranslation(['loan', 'common']);
  const { layout, images, fonts, gutters } = useTheme();

  return (
    <View
      style={[
        layout.colVCenter,
        layout.justifyCenter,
        layout.flex_1,
        gutters.rowGap_20,
      ]}>
      <ImageVariant
        source={images.illustration.processingTuition}
        resizeMode={'contain'}
        style={[layout.itemsCenter]}
      />
      <View style={[layout.itemsCenter, gutters.rowGap_5]}>
        <BaseText variant={TextVariant.H2} weight={TextWeight.Bold}>
          {t('no_loans')}
        </BaseText>
        <BaseText variant={TextVariant.M} style={[fonts.alignCenter]}>
          {t('no_loans_description')}
        </BaseText>
      </View>
      <BaseButton
        onPress={() => {
          navigationRef?.current?.navigate(Pages.HOME_SCREEN);
        }}
        label={t('common:loan_plan_success_screen.action2')}
        type={'darkPrimary'}
        width={'100%'}
        labelStyle={[{ color: '#C3D72D' }]}
        withShadow
      />
      <Spacer height={moderateScale(80)} />
    </View>
  );
};

export default EmptyLoansList;
