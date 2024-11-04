import { ErrorMsgTypes } from '@/enums/CustomToast';
import { AlertModule } from '@/store/localStore';
import { useFocusEffect, useNavigation } from '@react-navigation/native';
import { useCallback, useState } from 'react';
import { useDispatch } from 'react-redux';
import useTimeout from '../useTimeout';

//TODO: use ref instead
// eslint-disable-next-line no-var
var lastEvent: () => void | undefined;

//in case of needing to block other navigaor, use store
const useBlockNavigation = (allowDefaultBlocking = false) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();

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
            message: "You can't go back",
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
