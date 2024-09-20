import { BaseButton } from '@/components/atoms';
import { BaseText, TextVariant } from '@/components/atoms/BaseText/BaseText';
import { CloseIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';
import { useTheme } from '@/theme';
import React from 'react';
import { useTranslation } from 'react-i18next';
import { TouchableOpacity, View } from 'react-native';
import { useDispatch } from 'react-redux';

const SaveCardConfirmationModal = ({
  enteredPaymentAmount,
  onClose,
}: {
  enteredPaymentAmount: string;
  onClose: () => void;
}) => {
  const { layout, gutters, fonts } = useTheme();
  const { loanId } = useLoanInstallments();
  const { t } = useTranslation(['loan', 'common']);
  const dispatch = useDispatch();

  const onUserSaveCardRespond = (type: 'confirm' | 'decline') => () => {
    const initPaymentPayload = {
      amount: parseFloat(enteredPaymentAmount)?.toFixed(2),
      loanId,
      saveCard: type === 'confirm',
    };
    dispatch(initiatePaymentAction(initPaymentPayload));
  };

  return (
    <View
      style={[
        layout.fullWidth,
        gutters.padding_20,
        gutters.paddingHorizontal_24,
        gutters.rowGap_20,
      ]}>
      <View style={[layout.rowHCenter, layout.justifyBetween]}>
        <BaseText variant={TextVariant.H2}>
          {t('make_payment.save_card_confirmation_title')}
        </BaseText>
        <TouchableOpacity onPress={onClose}>
          <CloseIcon width={moderateScale(20)} height={moderateScale(20)} />
        </TouchableOpacity>
      </View>
      <BaseText variant={TextVariant.M} style={[fonts.gray500]}>
        {t('make_payment.save_card_confirmation_description')}
      </BaseText>
      <View
        style={[gutters.columnGap_10, layout.rowHCenter, layout.justifyCenter]}>
        <BaseButton
          type={'darkPrimary'}
          labelStyle={[fonts.primaryLime]}
          label={t('common:Confirm')}
          onPress={onUserSaveCardRespond('confirm')}
        />
        <BaseButton
          type={'primaryLight'}
          labelStyle={[fonts.primaryLimeDark]}
          label={t('common:decline')}
          onPress={onUserSaveCardRespond('decline')}
        />
      </View>
    </View>
  );
};

export default SaveCardConfirmationModal;
