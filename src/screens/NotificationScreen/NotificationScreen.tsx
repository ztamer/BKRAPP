import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useTranslation } from 'react-i18next';
import { Spacer } from '@/components/molecules';
import { moderateScale } from '@/helpers/dim';

const NotificationScreen = ({
  navigation,
}: ApplicationScreenProps<Pages.NOTIFICATION_SCREEN>) => {
  const { layout, images, gutters, fonts } = useTheme();
  const { t } = useTranslation(['home']);
  return (
    <SafeScreen title={t('notifications')} displayBackIcon>
      <View style={[gutters.marginHorizontal_20, layout.flex_1, layout.center]}>
        <ImageVariant
          source={images.emptyNotification}
          resizeMode={'contain'}
          style={[layout.itemsCenter]}
        />
        <View style={[layout.colVCenter, layout.fullWidth, gutters.rowGap_10]}>
          <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
            {t('empty_notifications_title')}
          </BaseText>
          <BaseText variant={TextVariant.M} style={[fonts.alignCenter]}>
            {t('empty_notifications_description')}
          </BaseText>
          <BaseButton
            label={t('empty_notifications_action_text')}
            style={[gutters.marginTop_10]}
            onPress={() => navigation.navigate(Pages.HOME_SCREEN)}
            type={'darkPrimary'}
            width={'100%'}
            withShadow
            labelStyle={[{ color: '#C3D72D' }]}
          />
        </View>
        <Spacer height={moderateScale(60)} />
      </View>
    </SafeScreen>
  );
};

export default NotificationScreen;
