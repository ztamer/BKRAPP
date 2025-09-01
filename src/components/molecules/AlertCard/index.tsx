import BaseText, { TextVariant } from '@/components/atoms/BaseText/BaseText';
import {
  AlertInfoIcon,
  ArrowLineIcon,
  CheckRoundedIcon,
  CustomUploadIcon,
  ExpiredIcon,
  PendingIcon,
  ScheduledIcon,
} from '@/components/atoms/Icons';
import { SkeletonCard } from '@/components/atoms/Skeleton/SkeletonCard';
import { Dim, moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { useTheme } from '@/theme';
import { FC, ReactNode } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import {
  View,
  TouchableOpacity,
  StyleProp,
  ViewStyle,
  DimensionValue,
} from 'react-native';

export enum AlertCardStatusEnum {
  SUCCESS = 'SUCCESS',
  INFO = 'INFO',
  SCHEDULED = 'SCHEDULED',
  EXPIRED = 'EXPIRED',
  PENDING = 'PENDING',
  UPLOAD = 'UPLOAD',
}

export interface AlertCardProps {
  onAlertPress?: () => void;
  customStyle?: StyleProp<ViewStyle>[];
  title: string;
  description: string | ReactNode;
  descriptionValues?: { [x: string]: any };
  buttonText?: string;
  onButtonPress?: () => void | Promise<void>;
  status: AlertCardStatusEnum;
  bottomTipComonent?: React.ReactNode;
}

const AlertCard: FC<AlertCardProps> = ({
  onAlertPress,
  customStyle,
  title,
  description,
  descriptionValues,
  buttonText,
  onButtonPress,
  status,
  bottomTipComonent,
}) => {
  const { gutters, layout, borders, backgrounds, colors } = useTheme();
  const { t } = useTranslation(['loan']);
  const { isRTL } = useLanguageOrientation();

  const AlertConfig: {
    [x: string]: {
      Icon: any;
      bgColor: any;
      iconColor?: string;
    };
  } = {
    [AlertCardStatusEnum.SUCCESS]: {
      Icon: CheckRoundedIcon,
      bgColor: backgrounds.primaryLight400,
    },
    [AlertCardStatusEnum.INFO]: {
      Icon: AlertInfoIcon,
      bgColor: { backgroundColor: colors.primaryLight100 },
    },
    [AlertCardStatusEnum.SCHEDULED]: {
      Icon: ScheduledIcon,
      bgColor: { backgroundColor: '#F8EBDB' },
    },
    [AlertCardStatusEnum.PENDING]: {
      Icon: PendingIcon,
      bgColor: backgrounds.primaryLight100,
    },
    [AlertCardStatusEnum.EXPIRED]: {
      Icon: ExpiredIcon,
      iconColor: colors.red600,
      bgColor: { backgroundColor: '#F1E0D9' },
    },
    [AlertCardStatusEnum.UPLOAD]: {
      Icon: CustomUploadIcon,
      bgColor: { backgroundColor: '#F8EBDB' },
    },
  };
  const { Icon, bgColor, iconColor } = AlertConfig[status];

  return (
    <TouchableOpacity
      style={[layout.fullWidth]}
      disabled={!onAlertPress}
      onPress={() => onAlertPress && onAlertPress()}>
      <View
        style={[
          borders.rounded_24,
          gutters.padding_14,
          gutters.rowGap_10,
          bgColor,
          customStyle,
        ]}>
        <View
          style={[
            layout.rowHCenter,
            gutters.columnGap_10,
            {
              flexDirection: isRTL ? 'row-reverse' : 'row',
              maxWidth: isRTL ? '100%' : '90%',
            },
          ]}>
          <Icon
            width={Dim.getDimension(20)}
            height={Dim.getDimension(20)}
            color={iconColor}
          />
          <BaseText variant={TextVariant.H3}>{title}</BaseText>
        </View>
        <BaseText
          variant={TextVariant.M}
          style={{ textAlign: isRTL ? 'right' : 'left' }}>
          <Trans
            t={t}
            i18nKey={description as any}
            values={descriptionValues}
            components={{
              strong: (
                <BaseText
                  variant={TextVariant.M}
                  style={{ fontWeight: 'bold' }}
                />
              ),
            }}
          />
        </BaseText>
        {bottomTipComonent && bottomTipComonent}
        {buttonText && (
          <TouchableOpacity
            style={[
              layout.row,
              gutters.columnGap_5,
              {
                justifyContent: isRTL ? 'flex-end' : 'flex-start',
              },
            ]}
            onPress={() => {
              if (onButtonPress) {
                onButtonPress();
              }
            }}>
            <BaseText
              variant={TextVariant.H3}
              color={'primary'}
              style={{ textAlign: isRTL ? 'right' : 'left' }}>
              {buttonText}
            </BaseText>
            <ArrowLineIcon
              width={Dim.getDimension(20)}
              fill={backgrounds.primary.backgroundColor}
              style={{
                transform: isRTL ? [{ rotate: '180deg' }] : [],
              }}
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};

export const LoanCardSkeleton: FC = () => {
  const { borders, gutters, layout } = useTheme();

  return (
    <View style={[borders.rounded_24, gutters.padding_20]}>
      <SkeletonCard
        height={moderateScale(120)}
        width={layout.fullWidth as unknown as DimensionValue}
      />
    </View>
  );
};

export default AlertCard;
