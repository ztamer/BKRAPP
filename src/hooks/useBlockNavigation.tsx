import { ErrorMsgTypes } from '@/enums/CustomToast';
import { AlertModule } from '@/store/localStore';
import { useNavigation } from '@react-navigation/native';
import { useEffect, useState } from 'react';
import { useDispatch } from 'react-redux';
import useTimeout from './useTimeout';

//in case of needing to block other navigaor, use store
const useBlockNavigation = (condition?: boolean) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();
  const setTimeout = useTimeout();

  const [blockGoingBack, setBlockGoingBack] = useState(true);

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      if (!(condition && blockGoingBack)) {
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
    return () => {
      unsubscribe();
    };
  }, [navigation, condition, blockGoingBack]);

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
