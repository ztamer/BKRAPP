import { ErrorMsgTypes } from '@/enums/CustomToast';
import { AlertModule } from '@/store/localStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import useTimeout from '../useTimeout';
import { useTranslation } from 'react-i18next';

//TODO: use ref instead
// eslint-disable-next-line no-var
var lastEvent: () => void | undefined;

//in case of needing to block other navigaor, use store
const useBlockNavigation = (allowDefaultBlocking = false) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation('common');

  const [blockGoingBack, setBlockGoingBack] = useState(true);

  useFocusEffect(
    useCallback(() => {
      lastEvent?.();
      const unsubscribe = navigation.addListener('beforeRemove', e => {
        if (!(allowDefaultBlocking && blockGoingBack)) {
          return;
        }

        e.preventDefault();
        dispatch(
          AlertModule.actions.showAlertAction({
            type: ErrorMsgTypes.Info,
            title: t('YOU_CANT_GO_BACK'),
            message: t('YOU_CANT_GO_BACK_DESCRIPTION'),
            duration: 3000,
            isBottomSheet: true,
          }),
        );
      });
      lastEvent = unsubscribe;
      return () => {
        unsubscribe();
      };
    }, [navigation, allowDefaultBlocking, blockGoingBack]),
  );

  const blockNavigation = () => {
    setTimeout(() => {
      setBlockGoingBack(true);
    }, 1500);
  };

  const releaseNavigation = () => {
    setTimeout(() => {
      setBlockGoingBack(false);
    }, 300);
  };

  return {
    blockNavigation,
    releaseNavigation,
  };
};

export default useBlockNavigation;
