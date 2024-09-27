import { Spacer } from '@/components/molecules';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
  SafeScreen,
} from '@/components/template';
import { Modals, Pages } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getLoaderSelector } from '@/store/localStore/challengeStore/selectors';
import { getSavedCardsAction } from '@/store/localStore/userIdentityStore/action';
import { getCardsSelector } from '@/store/localStore/userIdentityStore/selectors';
import { useTheme } from '@/theme';
import { AppScreenProps } from '@/types/navigation';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import React, { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { FlatList, RefreshControl } from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import CardItem from './CardItem';
import DeletePaymentCard from './modals/DeletePaymentCard';
import UpdatePaymentCard from './modals/UpdatePaymentCard';
import NoSavedCards from './NoSavedCards';

const SavedCardsScreen = ({}: AppScreenProps<Pages.SAVED_CARDS_SCREEN>) => {
  const { t } = useTranslation(['profile']);
  const { gutters, layout, colors } = useTheme();
  const dispatch = useDispatch();
  const { user: currentUser } = useCurrentUser();
  const savedUserCards = useSelector(getCardsSelector);
  const isCardsListLoading = useSelector(getLoaderSelector);
  const updateCardModalRef = useRef<BottomSheetModal>(null);
  const deleteCardModalRef = useRef<BottomSheetModal>(null);
  const [selectedCard, setSelectedCard] = useState<{
    cardLabel: string;
    hashedNumber: string;
    cardToken: string;
    isDefault: boolean;
  } | null>(null);

  useEffect(() => {
    triggerGetSavedCards();
  }, [currentUser?.userApp?.user?.id]);

  const triggerGetSavedCards = () => {
    if (currentUser?.userApp?.user?.id) {
      dispatch(getSavedCardsAction());
    }
  };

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
                cardLabel: item?.holderName,
                hashedNumber: item?.mastercardHashedNumber,
                isDefault: item?.isDefault,
                cardToken: item?.token,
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
              cardToken={selectedCard?.cardToken}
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
            // eslint-disable-next-line @typescript-eslint/restrict-template-expressions
            actionText={`${t('saved_cards.delete_card.title')}?`}>
            <DeletePaymentCard
              onCloseDelete={() => deleteCardModalRef?.current?.close()}
              cardToken={selectedCard?.cardToken}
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
