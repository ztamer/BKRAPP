import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import AnimatedSelect from '@/components/molecules/AnimatedSelect';
import { BottomSheetContainer, SafeScreen } from '@/components/template';
import { EmptyViewComponent } from '@/components/template/SafeScreen/SafeScreen';
import { Modals, Pages } from '@/enums/Pages';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { CurrentUser } from '@/types/schemas/types';
import { BottomSheetModal, SCREEN_HEIGHT } from '@gorhom/bottom-sheet';
import { AuthModule } from '@retail/rise-frontend-state-management';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Alert, TouchableOpacity, View } from 'react-native';
import { useSelector } from 'react-redux';
import PaymentSummary from '../PaymentSummary/PaymentSummary';
import SaveCardConfirmationModal from './SaveCardConfirmationModal';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { formatNumber } from '@/helpers/utils';
import useSavedCards from '@/hooks/useSavedCards';
import { ISavedUserMasterCard } from '@/types/schemas/card';

export interface ICard {
  cardNumber: string;
  token: string;
  name: string;
  default: boolean;
}

const SelectPaymentCard = ({
  navigation,
  route,
}: AppScreenProps<Pages.SELECT_PAYMENT_CARD>) => {
  const { borders, layout, gutters, common, fonts, backgrounds } = useTheme();
  const { loanId } = useLoanInstallments();
  const { enteredPaymentAmount } = route.params;
  const { t } = useTranslation(['loan', 'common']);
  const { isRTL } = useLanguageOrientation();
  const {
    getSavedCards,
    getCardsFromStorage,
    isCardsListLoading,
    clearCardsFromStorage,
  } = useSavedCards();
  const saveCardModalRef = useRef<BottomSheetModal>(null);

  const [selectedCard, setSelectedCard] = useState<string | null>();

  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const [savedUserMasterCards, setSavedUserMasterCards] = useState<
    ISavedUserMasterCard[]
  >([]);
  const currentUser: CurrentUser | undefined = useSelector(
    AuthModule.selectors.getAuthUserSelector,
  );

  useEffect(() => {
    if (currentUser?.userApp?.user?.id) {
      getSavedCards();
    }
  }, [currentUser?.userApp?.user?.id]);

  useEffect(() => {
    if (!isCardsListLoading) {
      setSavedUserMasterCards(getCardsFromStorage());
    }
  }, [isCardsListLoading]);

  useEffect(() => {
    const defaultCard = savedUserMasterCards?.find(item => item?.isDefault)?.id;
    if (defaultCard) {
      setSelectedCard(defaultCard?.toString());
    }
  }, [savedUserMasterCards?.length]);

  const handlePayBtn = () => {
    if (!selectedCard) {
      Alert.alert(
        t('make_payment.no_saved_cards_title'),
        t('make_payment.no_saved_cards_button_description'),
        [
          {
            text: 'Continue',
            onPress: handlePayWithNewCard,
          },
          { text: 'Cancel' },
        ],
      );
      return;
    }
    const cardToken = savedUserMasterCards?.find(
      card => card?.id === +selectedCard,
    )?.token;
    if (!cardToken) return;
    clearCardsFromStorage();
    navigation.navigate(Pages.CARD_VERIFICATION_PAGE, {
      token: cardToken,
      amount: parseFloat(parseFloat(enteredPaymentAmount)?.toFixed(2)),
      loanId,
    });
  };

  const handlePayWithNewCard = () => {
    saveCardModalRef.current?.present();
  };

  useEffect(() => {
    if (intObjPayment?.sessionId) {
      saveCardModalRef?.current?.close();
      setTimeout(() => {
        navigation.navigate(Pages.PAYMENT_PAGE, {
          saveCard: intObjPayment?.saveCard,
          enteredPaymentAmount,
        });
      }, 1000);
    }
  }, [intObjPayment?.sessionId]);

  return (
    <SafeScreen title={t('make_payment.pay_with_card')} displayBackIcon>
      <View style={[gutters.marginBottom_10, layout.flex_1, gutters.rowGap_20]}>
        <View>
          <View
            style={[
              gutters.rowGap_12,
              gutters.marginVertical_16,
              gutters.paddingHorizontal_20,
            ]}>
            <View>
              <BaseText variant={TextVariant.M} style={[fonts.gray300]}>
                {t('loan', { defaultValue: 'loan' })} #{formatNumber(loanId)}
              </BaseText>
              <BaseText variant={TextVariant.H3}>
                {t(
                  savedUserMasterCards?.length > 0
                    ? 'make_payment.select_card'
                    : 'make_payment.pay_with_new_card',
                )}
              </BaseText>
            </View>
          </View>
          <View style={[gutters.rowGap_20]}>
            {savedUserMasterCards?.length > 0 ? (
              <AnimatedSelect<string>
                defaultValue={savedUserMasterCards?.[0]?.id?.toString()}
                renderCustomComponent={({ label, value }) => {
                  const savedCard = savedUserMasterCards?.find(
                    item => item?.id?.toString() === value,
                  );
                  const cardNumber = `****${
                    savedCard?.mastercardHashedNumber?.slice(-4) ?? 'N/A'
                  }`;

                  return (
                    <View>
                      <View
                        style={[
                          layout.rowHCenter,
                          isRTL && layout.rowReverse,
                          gutters.columnGap_5,
                        ]}>
                        <BaseText variant={TextVariant.M} style={[fonts.bold]}>
                          {label}
                        </BaseText>

                        {savedCard?.isDefault && (
                          <View
                            style={[
                              backgrounds.primaryLimeDark,
                              borders.rounded_24,
                              gutters.paddingVertical_1,
                              gutters.paddingHorizontal_10,
                            ]}>
                            <BaseText
                              variant={TextVariant.M}
                              weight={TextWeight.Medium}
                              style={[fonts.primaryLime, { lineHeight: 16 }]}>
                              Default
                            </BaseText>
                          </View>
                        )}
                      </View>

                      <BaseText variant={TextVariant.M}>
                        {t('make_payment.ends_with', {
                          cardNumber,
                        })}
                      </BaseText>
                    </View>
                  );
                }}
                options={savedUserMasterCards?.map(item => ({
                  label: item?.holderName,
                  value: item?.id?.toString(),
                }))}
                onChange={selectedValue => {
                  setSelectedCard(selectedValue);
                }}
              />
            ) : (
              <BaseText
                variant={TextVariant.M}
                style={[gutters.paddingHorizontal_20]}>
                {t('make_payment.no_saved_cards_description')}
              </BaseText>
            )}
            <TouchableOpacity
              onPress={handlePayWithNewCard}
              style={[gutters.paddingHorizontal_20]}>
              <View
                style={[
                  layout.rowHCenter,
                  isRTL && layout.rowReverse,
                  gutters.columnGap_5,
                ]}>
                {savedUserMasterCards?.length > 0 && (
                  <BaseText variant={TextVariant.M}>
                    {t('or', { ns: 'common' })}
                  </BaseText>
                )}
                <BaseText
                  variant={TextVariant.M}
                  textAlign={'left'}
                  style={[fonts.textUnderLine, fonts.primary, fonts.bold]}>
                  {t(
                    savedUserMasterCards?.length > 0
                      ? 'make_payment.pay_with_another_card'
                      : 'make_payment.pay_with_new_card',
                  )}
                </BaseText>
              </View>
            </TouchableOpacity>
          </View>
        </View>
        <View style={[common.dividerLarge, layout.fullWidth]} />
        <View
          style={[
            layout.justifyBetween,
            layout.flex_1,
            gutters.paddingHorizontal_20,
          ]}>
          <PaymentSummary paymentAmount={enteredPaymentAmount} />
          <BaseButton
            onPress={handlePayBtn}
            label={t('make_payment.confirm_payment')}
            type={'darkPrimary'}
            width={'100%'}
            labelStyle={[fonts.primaryLime]}
            withShadow
          />
        </View>
      </View>

      <BottomSheetContainer
        name={Modals.SAVE_CARD_MODAL}
        ref={saveCardModalRef}
        handleComponent={EmptyViewComponent}
        enableDismissOnClose
        onDismiss={() =>
          saveCardModalRef &&
          saveCardModalRef.current &&
          saveCardModalRef.current.close()
        }
        snapPoints={[SCREEN_HEIGHT / 3.5, '50%']}>
        <SaveCardConfirmationModal
          enteredPaymentAmount={enteredPaymentAmount}
          onClose={() => saveCardModalRef?.current?.close()}
        />
      </BottomSheetContainer>
    </SafeScreen>
  );
};

export default SelectPaymentCard;
