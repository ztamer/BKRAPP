import {
  BankIconRequest,
  RequestLoanDetailsIcon,
  WaitingIcon,
} from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { View, Text, StyleSheet } from 'react-native';

export enum RequestLoanStatusEnum {
  INFO = 'info',
  INSTALL_PAYMENT = 'install_payment',
  NEAREST_BRANCH = 'nearest_branch',
}

type StatusType = {
  status?: RequestLoanStatusEnum;
};

export type RequestLoanStatusType = {
  backgroundColor: string;
  label: string;
  icon: React.FC<any>;
};

const RequestLoanStatus = ({ status }: StatusType) => {
  const { t } = useTranslation('process');
  const { isRTL } = useLanguageOrientation();
  const getStyle = (): RequestLoanStatusType => {
    switch (status) {
      case RequestLoanStatusEnum.INFO:
        return {
          backgroundColor: '#DEEBED',
          label: t('INSTALL_PAYMENT.REVIEW_DOCUMENTS'),
          icon: WaitingIcon,
        };
      case RequestLoanStatusEnum.NEAREST_BRANCH:
        return {
          backgroundColor: '#FCEAD8',
          label: t('INSTALL_PAYMENT.VISIT_BRANCH'),
          icon: BankIconRequest,
        };

      default:
        return {
          backgroundColor: '#FCEAD8',
          label: t('INSTALL_PAYMENT.SELECT_PLAN'),
          icon: RequestLoanDetailsIcon,
        };
    }
  };

  const customStyle = getStyle();

  return (
    <View
      style={[
        styles.buttonContainer,
        {
          backgroundColor: customStyle.backgroundColor,
          marginHorizontal: moderateScale(15),
          flexDirection: isRTL ? 'row-reverse' : 'row',
        },
      ]}>
      <customStyle.icon />
      <Text
        style={[styles.buttonText, { textAlign: isRTL ? 'right' : 'left' }]}>
        {customStyle.label}
      </Text>
    </View>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    alignItems: 'center',
    backgroundColor: '#FCEAD8',
    padding: moderateScale(7),
    gap: 10,
    borderRadius: 15,
    alignSelf: 'center',
    marginVertical: moderateScale(15),
  },
  icon: {
    marginRight: 10,
  },
  buttonText: {
    fontSize: 16,
    color: '#333',
    flex: 1,
  },
});

export default RequestLoanStatus;
