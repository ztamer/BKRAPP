import { ErrorMsgTypes } from '@/enums/CustomToast';
import { AlertModule } from '@/store/localStore';
import { useNavigation } from '@react-navigation/native';
import { useEffect } from 'react';
import { useDispatch } from 'react-redux';

//in case of needing to block other navigaor, use store
const useBlockNavigation = (condition: boolean) => {
  const navigation = useNavigation();
  const dispatch = useDispatch();

  useEffect(() => {
    const unsubscribe = navigation.addListener('beforeRemove', e => {
      if (!condition) {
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
  }, [navigation, condition]);
};

export default useBlockNavigation;
