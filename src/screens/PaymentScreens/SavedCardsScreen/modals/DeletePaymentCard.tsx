import { BaseButton, BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { DeleteBinIcon, EditIcon } from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import {
  deleteSavedCard,
  resetSavedCardsState,
} from '@/store/localStore/paymentCards/action';
import {
  isSaveCardDeleteLoadingSelector,
  isSaveCardDeleteSuccessSelector,
} from '@/store/localStore/paymentCards/selectors';
import { useTheme } from '@/theme';
import React, { useEffect } from 'react';
import { Trans, useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

interface DeletePaymentCardProps {
  cardId?: number;
  cardHashedNumber: string;
  goBack: () => void;
  onCloseDelete: () => void;
}

const DeletePaymentCard = (props: DeletePaymentCardProps) => {
  const { t } = useTranslation(['profile', 'common']);
  const { layout, gutters, backgrounds, fonts } = useTheme();
  const { cardHashedNumber, goBack, cardId, onCloseDelete } = props;
  const dispatch = useDispatch();
  const isSaveCardDeleteLoading = useSelector(isSaveCardDeleteLoadingSelector);
  const isSaveCardDeleteSuccess = useSelector(isSaveCardDeleteSuccessSelector);
  const onDeleteHandler = () => {
    if (!cardId) return;
    dispatch(deleteSavedCard({ id: cardId }));
  };

  useEffect(() => {
    if (isSaveCardDeleteSuccess) {
      resetSavedCardsState();
      onCloseDelete();
    }
  }, [isSaveCardDeleteSuccess]);

  return (
    <View
      style={[
        layout.fullWidth,
        gutters.rowGap_10,
        gutters.paddingHorizontal_20,
      ]}>
      <BaseText variant={TextVariant.M}>
        <Trans
          t={t}
          i18nKey={'saved_cards.delete_card.description'}
          values={{
            cardNumber: cardHashedNumber,
          }}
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

      <View style={[gutters.rowGap_10]}>
        <BaseButton
          leftIcon={
            <DeleteBinIcon
              width={moderateScale(23)}
              height={moderateScale(23)}
            />
          }
          onPress={onDeleteHandler}
          label={t('saved_cards.delete_card.confirm_delete')}
          style={[backgrounds.red400]}
          width={'100%'}
          labelStyle={[fonts.red600]}
          isLoading={isSaveCardDeleteLoading}
        />
        <BaseButton
          leftIcon={<EditIcon />}
          onPress={goBack}
          label={t('go_back', { ns: 'common' })}
          type={'primaryLight'}
          width={'100%'}
          labelStyle={[fonts.primary]}
        />
      </View>
    </View>
  );
};

export default DeletePaymentCard;
