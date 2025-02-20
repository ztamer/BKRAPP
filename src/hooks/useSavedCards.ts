import { MMKV } from 'react-native-mmkv';
import { ISavedUserMasterCard } from '@/types/schemas/card';
import { PaymentCardsServices } from '@/store/localStore/paymentCards/service';
import globalApplicationContext from '@/store/globalApplicationContext';
import { useEffect, useRef } from 'react';
import { LoggerService } from '@platform/rise-frontend-core';
import { useDispatch, useSelector } from 'react-redux';
import {
  getCardsLoader,
  isSaveCardDeleteLoadingSelector,
  isSaveCardDeleteSuccessSelector,
  isSaveCardUpdatingLoadingSelector,
  isSaveCardUpdatingSuccessSelector,
} from '@/store/localStore/paymentCards/selectors';
import {
  deleteSavedCardAction,
  errorDeleteSavedCard,
  errorGetSavedCardsAction,
  errorUpdateSavedCard,
  getSavedCardsAction,
  resetSavedCardsStateAction,
  successDeleteSavedCard,
  successGetSavedCardsAction,
  successUpdateSavedCard,
  updateSavedCardAction,
} from '@/store/localStore/paymentCards/action';
import CryptoJS from 'react-native-crypto-js';

const storage = new MMKV({
  id: 'savedCards',
  encryptionKey: 'myEncryptionKey',
});

const decryptText = (ciphertext: string, secretKey: string): any => {
  try {
    const bytes = CryptoJS.AES.decrypt(ciphertext, secretKey);
    const decryptedData = bytes.toString(CryptoJS.enc.Utf8);

    return decryptedData;
  } catch (e) {
    return '';
  }
};

const encryptText = (text: string, secretKey: string): any => {
  try {
    const ciphertext = CryptoJS.AES.encrypt(text, secretKey).toString();
    return ciphertext;
  } catch (e) {
    return '';
  }
};

const useSavedCards = () => {
  const serviceRef = useRef(new PaymentCardsServices(globalApplicationContext));
  const dispatch = useDispatch();
  const isCardsListLoading = useSelector(getCardsLoader);
  const isUpdatingSavedCardLoading = useSelector(
    isSaveCardUpdatingLoadingSelector,
  );
  const isUpdatingSavedCardSuccess = useSelector(
    isSaveCardUpdatingSuccessSelector,
  );

  const isDeleteSavedCardLoading = useSelector(isSaveCardDeleteLoadingSelector);
  const isDeleteSavedCardSuccess = useSelector(isSaveCardDeleteSuccessSelector);

  const getSavedCards = () => {
    dispatch(getSavedCardsAction());
    clearCardsFromStorage();
    serviceRef.current
      .getSavedCards()
      ?.then((response: string) => {
        dispatch(successGetSavedCardsAction());
        saveCardsToStorage(response);
      })
      .catch(e => {
        dispatch(errorGetSavedCardsAction(e));
        LoggerService.error(e);
      });
  };

  const updateSavedCard = (actionPayload: {
    cardId: number;
    cardLabel: string;
    isDefault: boolean;
  }) => {
    dispatch(updateSavedCardAction());

    serviceRef.current
      .updateSavedCard(actionPayload)
      ?.then(() => {
        dispatch(successUpdateSavedCard());
        updateCardInStorage(actionPayload);
      })
      .catch(e => {
        LoggerService.error(e);
        dispatch(errorUpdateSavedCard(e));
      });
    //   updateCardInStorage(actionPayload);
  };

  const deleteSavedCard = (cardId: number) => {
    dispatch(deleteSavedCardAction());
    serviceRef.current
      .deleteSavedCard({ id: cardId })
      ?.then(response => {
        if (response) {
          deleteCardFromStorage(cardId);
          dispatch(successDeleteSavedCard());
        }
      })
      .catch(e => {
        LoggerService.error(e);
        dispatch(errorDeleteSavedCard(e));
      });
  };

  const resetSavedCardsState = () => {
    dispatch(resetSavedCardsStateAction());
  };

  const saveCardsToStorage = (cards: string) => {
    storage.set('savedCards', cards);
  };

  const updateCardInStorage = (actionPayload: {
    cardId: number;
    cardLabel: string;
    isDefault: boolean;
  }) => {
    const cards = getCardsFromStorage();
    const updatedCards = cards.map(card => {
      if (card.id === actionPayload.cardId) {
        return {
          ...card,
          displayName: actionPayload.cardLabel,
          isDefault: actionPayload.isDefault,
        };
      }
      return card;
    });

    const encryptedData: string = encryptText(
      JSON.stringify(updatedCards),
      'c22bc7ec-90f7-4f',
    );
    saveCardsToStorage(encryptedData);
  };

  const deleteCardFromStorage = (cardId: number) => {
    const cards = getCardsFromStorage();
    const updatedCards = cards.filter(card => card.id !== cardId);
    const encryptedData: string = encryptText(
      JSON.stringify(updatedCards),
      'c22bc7ec-90f7-4f',
    );
    saveCardsToStorage(encryptedData);
  };

  const getCardsFromStorage = (): ISavedUserMasterCard[] => {
    const cards = storage.getString('savedCards');
    const decryptedResponse: string = cards
      ? decryptText(cards, 'c22bc7ec-90f7-4f')
      : '';

    return decryptedResponse ? JSON.parse(decryptedResponse) : [];
  };

  const getCardByIdFromStorage = (
    cardId: number,
  ): ISavedUserMasterCard | undefined => {
    const cards = getCardsFromStorage();
    return cards.find(card => card.id === cardId);
  };

  const clearCardsFromStorage = () => {
    storage.delete('savedCards');
  };

  useEffect(() => {
    return () => {
      clearCardsFromStorage();
    };
  }, []);

  useEffect(() => {
    if (isDeleteSavedCardSuccess || isUpdatingSavedCardSuccess) {
      getSavedCards();
    }
  }, [isUpdatingSavedCardSuccess, isDeleteSavedCardSuccess]);

  return {
    getCardsFromStorage,
    saveCardsToStorage,
    updateCardInStorage,
    deleteCardFromStorage,
    getCardByIdFromStorage,
    clearCardsFromStorage,
    isDeleteSavedCardLoading,
    isDeleteSavedCardSuccess,
    isUpdatingSavedCardLoading,
    isUpdatingSavedCardSuccess,
    isCardsListLoading,
    resetSavedCardsState,
    getSavedCards,
    deleteSavedCard,
    updateSavedCard,
  };
};

export default useSavedCards;
