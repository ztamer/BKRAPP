import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getSavedCardsAction } from '@/store/localStore/userIdentityStore/action';
import { getCardsSelector } from '@/store/localStore/userIdentityStore/selectors';
import { useTheme } from '@/theme';
import { UserProfileScreenProps } from '@/types/navigation';
import { ISavedUserMasterCard } from '@/types/schemas/card';
import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';

const ManageSavedCards =
  ({}: UserProfileScreenProps<Pages.MANAGE_SAVED_CARDS>) => {
    const { layout, images, gutters } = useTheme();
    const storedCards: ISavedUserMasterCard[] = useSelector(getCardsSelector);
    const { user: currentUser } = useCurrentUser();
    const dispatch = useDispatch();
    const [cardsList, setCadsList] = useState<ISavedUserMasterCard[] | null>(
      null,
    );
    useEffect(() => {
      if (!storedCards) {
        dispatch(
          getSavedCardsAction({
            customerId: currentUser?.userApp?.user?.identityNumber as string,
          }),
        );
        setCadsList(storedCards);
      } else {
        setCadsList(storedCards);
      }
    }, [storedCards]);
    return (
      <SafeScreen title={'Manage my cards'} displayBackIcon>
        {(!cardsList || !cardsList.length) && (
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
              No cards saved yet
            </BaseText>
            <BaseText variant={TextVariant.M}>
              Add a card and shorten payment process
            </BaseText>
          </View>
        )}
      </SafeScreen>
    );
  };

export default ManageSavedCards;
