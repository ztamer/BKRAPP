import React from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { ApplicationScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

const NotificationScreen =
  ({}: ApplicationScreenProps<Pages.NOTIFICATION_SCREEN>) => {
    const { layout, images, gutters } = useTheme();
    return (
      <SafeScreen title={'Notifications'} displayBackIcon>
        <View
          style={[
            layout.colVCenter,
            gutters.rowGap_12,
            gutters.marginVertical_16,
          ]}>
          <ImageVariant
            source={images.defaultImage}
            resizeMode={'contain'}
            style={[layout.itemsCenter, gutters.marginBottom_18]}
          />
          <BaseText variant={TextVariant.L} weight={TextWeight.Bold}>
            No notifications yet
          </BaseText>
          <BaseText variant={TextVariant.M}>
            Browse, apply and manage your installments from here!
          </BaseText>
        </View>
      </SafeScreen>
    );
  };

export default NotificationScreen;
