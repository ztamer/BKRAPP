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
import { Dim } from '@/helpers/dim';
import { useTheme } from '@/theme';
import React, { ReactNode, useMemo } from 'react';
import { View, TouchableOpacity, StyleProp, ViewStyle } from 'react-native';

export enum AlertCardStatusEnum {
  SUCCESS,
  INFO,
  SCHEDULED,
  EXPIRED,
  PENDING,
  UPLOAD,
}

export interface AlertCardProps {
  onAlertPress?: () => void;
  customStyle?: StyleProp<ViewStyle>[];
  title: string;
  description: string | ReactNode;
  buttonText?: string;
  onButtonPress?: () => void;
  status: AlertCardStatusEnum;
}

const AlertCard: React.FC<AlertCardProps> = ({
  onAlertPress,
  customStyle,
  title,
  description,
  buttonText,
  onButtonPress,
  status,
}) => {
  const { gutters, layout, borders, backgrounds } = useTheme();
  const AlertConfig = {
    [AlertCardStatusEnum.SUCCESS]: {
      Icon: CheckRoundedIcon,
      bgColor: backgrounds.primaryLight400,
    },
    [AlertCardStatusEnum.INFO]: {
      Icon: AlertInfoIcon,
      bgColor: { backgroundColor: '#ECF3BF' },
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
      bgColor: { backgroundColor: '#F1E0D9' },
    },
    [AlertCardStatusEnum.UPLOAD]: {
      Icon: CustomUploadIcon,
      bgColor: { backgroundColor: '#F8EBDB' },
    },
  };
  const { Icon, bgColor } = useMemo(() => AlertConfig[status], [status]);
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
        <View style={[layout.rowHCenter, gutters.columnGap_5]}>
          <Icon width={Dim.getDimension(20)} height={Dim.getDimension(20)} />
          <BaseText variant={TextVariant.H3}>{title}</BaseText>
        </View>
        <BaseText variant={TextVariant.M}>{description}</BaseText>
        {buttonText && (
          <TouchableOpacity
            style={[layout.row, gutters.columnGap_5, layout.justifyStart]}
            onPress={() => onButtonPress && onButtonPress()}>
            <BaseText
              variant={TextVariant.H3}
              color={'primary'}
              textAlign={'left'}>
              {buttonText}
            </BaseText>
            <ArrowLineIcon
              width={Dim.getDimension(20)}
              fill={backgrounds.primary.backgroundColor}
            />
          </TouchableOpacity>
        )}
      </View>
    </TouchableOpacity>
  );
};
export default AlertCard;
