import { ErrorMsgTypes } from '@/enums/CustomToast';
import { AlertModule, NavigationModule } from '@/store/localStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useDispatch, useSelector } from 'react-redux';
import useTimeout from '../useTimeout';
import { useTranslation } from 'react-i18next';
import { useEffect } from 'react';

//TODO: use ref instead
// eslint-disable-next-line no-var
var lastEvent: () => void | undefined;

//in case of needing to block other navigaor, use store
const useBlockNavigation = (allowDefaultBlocking = false) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();
  const { t } = useTranslation('common');

  const isNavigationBlocked = useSelector(
    NavigationModule.selectors.getIsNavigationBlocked,
  );

  useEffect(() => {
    if (allowDefaultBlocking) {
      dispatch(NavigationModule.actions.blockNavigation());
    } else {
      dispatch(NavigationModule.actions.releaseNavigation());
    }
  }, [allowDefaultBlocking]);

  useFocusEffect(() => {
    lastEvent?.();
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      if (!isNavigationBlocked) {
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

      lastEvent = unsubscribe;
    });

    return () => {
      unsubscribe();
    };
  });

  const blockNavigation = () => {
    setTimeout(() => {
      dispatch(NavigationModule.actions.blockNavigation());
    }, 1500);
  };

  const releaseNavigation = () => {
    setTimeout(() => {
      dispatch(NavigationModule.actions.releaseNavigation());
    }, 300);
  };

  return {
    blockNavigation,
    releaseNavigation,
    blocked: isNavigationBlocked || allowDefaultBlocking,
  };
};

export default useBlockNavigation;
