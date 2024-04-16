import React, { useEffect, useState } from 'react';
import { View } from 'react-native';
import { useTheme } from '@/theme';
import { SafeScreen } from '@/components/template';
import { UserProfileScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { BaseText, ImageVariant } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { useDispatch, useSelector } from 'react-redux';
import { getCardsSelector } from '@/store/localStore/userIdentityStore/selectors';
import { getSavedCardsAction } from '@/store/localStore/userIdentityStore/action';
import { CurrentUser } from '@/types/schemas/types';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { CardObject } from '@/types/schemas/card';

const ManageSavedCards =
  ({}: UserProfileScreenProps<Pages.MANAGE_SAVED_CARDS>) => {
    const { layout, images, gutters } = useTheme();
    const storedCards: CardObject[] = useSelector(getCardsSelector);
    const currentUser: CurrentUser | undefined = useSelector(
      AuthModule.selectors.getAuthUserSelector,
    );
    const dispatch = useDispatch();
    const [cardsList, setCadsList] = useState<CardObject[] | null>(null);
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
