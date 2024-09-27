import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { CardIcon } from '@/components/atoms/Icons';
import { Spacer } from '@/components/molecules';
import { Navigator, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { navigationRef } from '@/navigators/utils';
import { initiatePaymentAction } from '@/store/localStore/loanStore/action';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import React, { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const NoSavedCards = () => {
  const { t } = useTranslation(['profile', 'common']);
  const { layout, images, fonts, gutters } = useTheme();
  const dispatch = useDispatch();
  const intObjPayment = useSelector(getPaymentInitiatorSelector);

  const setupBankCardHandler = () => {
    const initPaymentPayload = {
      amount: '1',
    };
    dispatch(initiatePaymentAction(initPaymentPayload));
  };

  useEffect(() => {
    if (intObjPayment?.sessionId) {
      navigationRef.current?.navigate(Navigator.PAYMENT, {
        screen: Pages.PAYMENT_PAGE,
        params: {
          saveCard: true,
          isTestPayment: true,
        },
      });
    }
  }, [intObjPayment?.sessionId]);

  return (
    <View
      style={[
        layout.colVCenter,
        layout.justifyCenter,
        layout.flex_1,
        gutters.rowGap_20,
      ]}>
      <View style={[layout.colVCenter, layout.justifyCenter]}>
        <ImageVariant
          source={images.illustration.noSavedCards}
          resizeMode={'contain'}
          style={[layout.itemsCenter]}
        />
        <View style={[layout.itemsCenter, gutters.rowGap_5]}>
          <BaseText variant={TextVariant.H2} weight={TextWeight.Bold}>
            {t('saved_cards.empty_saved_cards')}
          </BaseText>
          <BaseText
            variant={TextVariant.M}
            style={[fonts.alignCenter, fonts.gray500]}>
            {t('saved_cards.empty_saved_cards', { context: 'description' })}
          </BaseText>
        </View>
      </View>
      <View style={[gutters.rowGap_10, layout.fullWidth]}>
        <BaseButton
          leftIcon={<CardIcon />}
          onPress={setupBankCardHandler}
          label={t('saved_cards.setup_bank_card')}
          type={'darkPrimary'}
          width={'100%'}
          labelStyle={[{ color: '#C3D72D' }]}
        />
        <BaseText
          variant={TextVariant.M}
          style={[fonts.alignCenter, fonts.bodyGray2]}>
          {t('saved_cards.setup_bank_card_warning')}
        </BaseText>
      </View>
      <Spacer height={moderateScale(80)} />
    </View>
  );
};

export default NoSavedCards;
