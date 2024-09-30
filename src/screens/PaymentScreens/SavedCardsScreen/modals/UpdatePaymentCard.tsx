import { BaseButton } from '@/components/atoms';
import CheckBox from '@/components/atoms/CheckBox';
import { DeleteBinIcon, EditIcon } from '@/components/atoms/Icons';
import TextInput from '@/components/atoms/TextInput/TextInput';
import { moderateScale } from '@/helpers/dim';
import {
  resetSavedCardsState,
  updateSavedCard,
} from '@/store/localStore/paymentCards/action';
import {
  isSaveCardUpdatingLoadingSelector,
  isSaveCardUpdatingSuccessSelector,
} from '@/store/localStore/paymentCards/selectors';
import { useTheme } from '@/theme';
import React, { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

interface UpdatePaymentCardProps {
  cardLabelPlaceholder: string;
  onPressDelete: () => void;
  isCardDefault?: boolean;
  cardId?: number;
  onCloseUpdate: () => void;
}

const UpdatePaymentCard = (props: UpdatePaymentCardProps) => {
  const {
    cardLabelPlaceholder,
    onPressDelete,
    isCardDefault,
    cardId,
    onCloseUpdate,
  } = props;
  const [cardLabel, setCardLabel] = useState<string>(cardLabelPlaceholder);
  const [defaultCard, setDefaultCard] = useState(isCardDefault);
  const { t } = useTranslation(['profile', 'common']);
  const { layout, gutters, backgrounds, fonts } = useTheme();
  const dispatch = useDispatch();
  const isSaveCardUpdatingLoading = useSelector(
    isSaveCardUpdatingLoadingSelector,
  );
  const isSaveCardUpdatingSuccess = useSelector(
    isSaveCardUpdatingSuccessSelector,
  );

  const onUpdateHandler = () => {
    if (!cardId || defaultCard === undefined) return;
    dispatch(updateSavedCard({ cardId, cardLabel, isDefault: defaultCard }));
  };

  useEffect(() => {
    if (isSaveCardUpdatingSuccess) {
      onCloseUpdate();
      resetSavedCardsState();
    }
  }, [isSaveCardUpdatingSuccess]);

  return (
    <View style={[layout.fullWidth, gutters.rowGap_10]}>
      <TextInput
        label={t('saved_cards.edit_card.card_label')}
        onChangeText={setCardLabel}
        value={cardLabel}
        defaultValue={cardLabelPlaceholder}
        placeholder={cardLabelPlaceholder}
        customStyle={{
          container: [gutters.paddingHorizontal_20],
        }}
      />
      <CheckBox
        label={t('saved_cards.edit_card.set_default')}
        onPress={() => {
          setDefaultCard(_prev => !_prev);
        }}
        selected={defaultCard ?? false}
        showCheckBox
        labelStyle={[fonts.dark]}
        iconContainerStyle={[
          defaultCard && backgrounds.primary,
          gutters.marginHorizontal_0,
        ]}
        wrapperStyle={[
          defaultCard && backgrounds.primaryLime,
          gutters.paddingHorizontal_20,
          gutters.columnGap_10,
        ]}
      />

      <View style={[gutters.paddingHorizontal_20, gutters.rowGap_10]}>
        <BaseButton
          leftIcon={<EditIcon />}
          onPress={onUpdateHandler}
          label={t('UPDATE', { ns: 'common' })}
          type={'darkPrimary'}
          width={'100%'}
          labelStyle={[{ color: '#C3D72D' }]}
          isLoading={isSaveCardUpdatingLoading}
        />
        <BaseButton
          leftIcon={
            <DeleteBinIcon
              width={moderateScale(20)}
              height={moderateScale(20)}
            />
          }
          onPress={onPressDelete}
          label={t('saved_cards.delete_card.title')}
          style={[backgrounds.red400]}
          width={'100%'}
          labelStyle={[fonts.red600]}
        />
      </View>
    </View>
  );
};

export default UpdatePaymentCard;
