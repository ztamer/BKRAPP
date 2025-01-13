import { View, TouchableOpacity } from 'react-native';
import React from 'react';
import { useTheme } from '@/theme';
import BaseText, {
  TextVariant,
  TextWeight,
} from '@/components/atoms/BaseText/BaseText';
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import {
  NotificationInfoIcon,
  NotificationOfferIcon,
  NotificationTimingIcon,
} from '@/components/atoms/Icons';
import { formatTimeStamp } from '@/helpers/utils';

interface INotificationCardProps {
  titleAr?: string;
  titleEn?: string;
  contentAr?: string;
  contentEn?: string;
  createdDate: number;
  notificationStatus: NotificationStatus;
  notificationType: NotificationType;
  onClick?: () => void;
}

export enum NotificationStatus {
  SENT = 'SENT',
  READ = 'READ',
  FAILED = 'FAILED',
  DELETED = 'DELETED',
  CONFIRMED = 'CONFIRMED',
}

export enum NotificationType {
  TIMING = 'TIMING',
  INFO = 'INFO',
  OFFER = 'OFFER',
}

export default function NotificationCard({
  titleEn,
  titleAr,
  contentAr,
  contentEn,
  notificationStatus,
  notificationType,
  onClick,
  createdDate,
}: INotificationCardProps) {
  const { layout, backgrounds, gutters, colors } = useTheme();
  const { isRTL } = useLanguageOrientation();

  const renderNotificationIcon = () => {
    switch (notificationType) {
      case NotificationType.INFO:
        return <NotificationInfoIcon />;
      case NotificationType.OFFER:
        return <NotificationOfferIcon />;

      case NotificationType.TIMING:
        return <NotificationTimingIcon />;

      default:
        return <NotificationInfoIcon />;
    }
  };

  return (
    <TouchableOpacity
      style={[
        layout.rowHCenter,
        isRTL && layout.rowReverse,
        notificationStatus === NotificationStatus.SENT &&
          backgrounds.primaryLight100,
        gutters.marginVertical_8,
        gutters.padding_12,
        {
          borderRadius: moderateScale(12),
          gap: moderateScale(10),
          borderColor: colors.primaryLight100,
          borderWidth: 1,
          height: Dim.getDimension(110),
        },
      ]}
      onPress={onClick}>
      {renderNotificationIcon()}

      <View style={[layout.flex_1, layout.col, { gap: moderateScale(8) }]}>
        <View
          style={[
            layout.rowHCenter,
            isRTL && layout.rowReverse,
            layout.justifyBetween,
          ]}>
          <View
            style={[
              layout.rowHCenter,
              isRTL && layout.rowReverse,
              layout.width60,
            ]}>
            <BaseText
              variant={TextVariant.H3}
              weight={TextWeight.Bold}
              ellipsizeMode={'tail'}
              numberOfLines={2}
              color={'dark'}>
              {isRTL ? titleAr : titleEn}
            </BaseText>
            {notificationStatus === NotificationStatus.SENT && (
              <View
                style={{
                  marginHorizontal: moderateScale(6),
                  width: moderateScale(8),
                  height: moderateScale(8),
                  borderRadius: moderateScale(8),
                  backgroundColor: colors.alertingOrange,
                }}
              />
            )}
          </View>
          <BaseText
            variant={TextVariant.M}
            weight={TextWeight.Regular}
            color={'bodyGray2'}>
            {formatTimeStamp(createdDate, isRTL)}
          </BaseText>
        </View>
        <View>
          <BaseText
            variant={TextVariant.M}
            weight={TextWeight.Regular}
            textAlign={isRTL ? 'right' : 'left'}
            ellipsizeMode={'tail'}
            numberOfLines={3}
            style={[{ color: '#565656', marginBottom: 10 }]}>
            {isRTL ? contentAr : contentEn}
          </BaseText>
        </View>
      </View>
    </TouchableOpacity>
  );
}
