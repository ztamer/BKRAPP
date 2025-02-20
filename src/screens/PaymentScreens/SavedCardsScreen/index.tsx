import { Spacer } from '@/components/molecules';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { Modals, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { FC, useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl } from 'react-native';
import CardItem from './CardItem';
import DeletePaymentCard from './modals/DeletePaymentCard';
import UpdatePaymentCard from './modals/UpdatePaymentCard';
import NoSavedCards from './NoSavedCards';
import useSavedCards from '@/hooks/useSavedCards';
import { ISavedUserMasterCard } from '@/types/schemas/card';

const SavedCardsScreen: FC<AppScreenProps<Pages.SAVED_CARDS_SCREEN>> = () => {
  const { t } = useTranslation(['profile']);
  const { gutters, layout, colors } = useTheme();
  const { isCardsListLoading, getCardsFromStorage, getSavedCards } =
    useSavedCards();
  const { user: currentUser } = useCurrentUser();
  const [savedUserCards, setSavedUserCards] = useState<ISavedUserMasterCard[]>(
    [],
  );
  const updateCardModalRef = useRef<BottomSheetModal>(null);
  const deleteCardModalRef = useRef<BottomSheetModal>(null);
  const [selectedCard, setSelectedCard] = useState<{
    cardLabel: string;
    hashedNumber: string;
    cardId: number;
    isDefault: boolean;
  } | null>(null);

  useEffect(() => {
    triggerGetSavedCards();
  }, [currentUser?.userApp?.user?.id]);

  const triggerGetSavedCards = () => {
    if (currentUser?.userApp?.user?.id) {
      getSavedCards();
    }
  };

  useEffect(() => {
    if (!isCardsListLoading) {
      setSavedUserCards(getCardsFromStorage());
    }
  }, [isCardsListLoading]);

  return (
    <SafeScreen
      title={t('payment_cards')}
      displayBackIcon
      childrenStyle={[gutters.marginHorizontal_20]}>
      <FlatList
        contentContainerStyle={[
          gutters.rowGap_10,
          savedUserCards && savedUserCards?.length === 0 && layout.flex_1,
        ]}
        data={savedUserCards}
        renderItem={({ item }) => (
          <CardItem
            openUpdateSheetHandler={() => () => {
              updateCardModalRef?.current?.present();
              setSelectedCard({
                cardLabel: item?.displayName || item?.holderName,
                hashedNumber: item?.mastercardHashedNumber,
                isDefault: item?.isDefault,
                cardId: item?.id,
              });
            }}
            {...item}
          />
        )}
        ListEmptyComponent={() => <NoSavedCards />}
        {...(savedUserCards &&
          savedUserCards?.length > 0 && {
            ListFooterComponent: <Spacer height={moderateScale(80)} />,
          })}
        refreshControl={
          <RefreshControl
            refreshing={isCardsListLoading}
            onRefresh={triggerGetSavedCards}
            colors={[colors.primary]}
            tintColor={'#0034AF'}
          />
        }
      />

      <BottomSheetContainer
        name={Modals.UPDATE_SAVED_CARD}
        ref={updateCardModalRef}
        enableDismissOnClose
        onDismiss={() =>
          updateCardModalRef &&
          updateCardModalRef.current &&
          updateCardModalRef.current.close()
        }
        snapPoints={['55%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => updateCardModalRef?.current?.close()}
            actionText={t('saved_cards.edit_card.title')}>
            <UpdatePaymentCard
              onCloseUpdate={() => updateCardModalRef?.current?.close()}
              cardId={selectedCard?.cardId}
              isCardDefault={selectedCard?.isDefault ?? false}
              cardLabelPlaceholder={
                selectedCard?.cardLabel ?? t('saved_cards.edit_card.card_label')
              }
              onPressDelete={() => {
                updateCardModalRef?.current?.close();
                deleteCardModalRef?.current?.present();
              }}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>

      <BottomSheetContainer
        name={Modals.DELETE_SAVED_CARD}
        ref={deleteCardModalRef}
        enableDismissOnClose
        onDismiss={() =>
          deleteCardModalRef &&
          deleteCardModalRef.current &&
          deleteCardModalRef.current.close()
        }
        snapPoints={['40%']}>
        <BottomSheetView>
          <CombinedHeaderLayout
            isLoading={false}
            handleClose={() => deleteCardModalRef?.current?.close()}
            actionText={`${t('saved_cards.delete_card.title')}?`}>
            <DeletePaymentCard
              onCloseDelete={() => deleteCardModalRef?.current?.close()}
              cardId={selectedCard?.cardId}
              goBack={() => {
                deleteCardModalRef?.current?.close();
                updateCardModalRef?.current?.present();
              }}
              cardHashedNumber={selectedCard?.hashedNumber?.slice(-4) ?? 'N/A'}
            />
          </CombinedHeaderLayout>
        </BottomSheetView>
      </BottomSheetContainer>
    </SafeScreen>
  );
};

export default SavedCardsScreen;
