import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { AlertModule, LoaderModule } from '@/store/localStore';
import { useCallback, useEffect, useState } from 'react';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import Modal from 'react-native-modal';
import { Pressable, View } from 'react-native';
import {
  CloseIcon,
  ErrorIcon,
  InfoIcon,
  SuccessIcon,
} from '@/components/atoms/Icons';
import { BaseText } from '@/components/atoms';
import { getNestedObject } from '@/helpers/utils';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';

const AppAlert = () => {
  const { t } = useTranslation(['common']);
  const { layout, borders, gutters, backgrounds } = useTheme();
  const showAlertStatus = useSelector(AlertModule.selectors.getAlertSelector);
  const dispatch = useDispatch();
  const alertStatus = getNestedObject(showAlertStatus, ['payload', 'status']);
  const [type, setType] = useState({ title: 'Success', color: 'success' });

  // eslint-disable-next-line consistent-return
  const getAlertMsg = useCallback(() => {
    if (showAlertStatus) {
      switch (showAlertStatus?.type) {
        case ErrorMsgTypes.Error: {
          switch (alertStatus) {
            case 403:
            case 401:
              return t('SessionExpired');
            case 400:
              return showAlertStatus?.payload?.data?.message ?? t('BadRequest');
            default:
              return (
                showAlertStatus?.payload?.header?.errorMsg ?? t('CommonError')
              );
          }
        }
        case ErrorMsgTypes.Info:
          return showAlertStatus?.payload?.header?.errorMsg ===
            'No active task.'
            ? t('IN_PROGRESS')
            : showAlertStatus?.payload?.header?.errorMsg ||
                showAlertStatus?.payload ||
                '';
        case ErrorMsgTypes.Process:
          return showAlertStatus?.payload?.code === 'OPENED'
            ? 'You have a loan request associated to the same device! please login to your account. '
            : showAlertStatus?.payload;
        default:
          return showAlertStatus?.payload;
      }
    }
  }, [showAlertStatus]);

  const onCancel = () => {
    if (alertStatus === 403 || alertStatus === 401) {
      // globalState
      //   .getStore()
      //   .dispatch(AuthModule.actions.authLogoutRequestAction());
      dispatch(AlertModule.actions.hideAlertAction());
    } else if (
      alertStatus === 400 &&
      showAlertStatus?.payload?.data?.businessCode === 'OTP.304'
    ) {
      dispatch(AlertModule.actions.hideAlertAction());
    } else {
      dispatch(AlertModule.actions.hideAlertAction());
    }
  };

  useEffect(() => {
    if (showAlertStatus) {
      // hide loader in case global laoder was on run status
      dispatch(LoaderModule.actions.hideLoaderAction());
      switch (showAlertStatus?.type) {
        case ErrorMsgTypes.Error:
          setType({ title: ErrorMsgTypes.Error, color: 'danger' });
          break;
        case ErrorMsgTypes.Info:
          setType({ title: ErrorMsgTypes.Info, color: 'warning' });
          break;
        case ErrorMsgTypes.Process:
          setType({ title: ErrorMsgTypes.Info, color: 'warning' });
          break;
        case ErrorMsgTypes.Success:
          setType({ title: ErrorMsgTypes.Success, color: 'success' });
          break;
        default:
          setType({ title: 'Unhandled type', color: 'success' });
      }
    }
  }, [showAlertStatus]);

  return (
    <View>
      {showAlertStatus && (
        <Modal isVisible={showAlertStatus} onBackdropPress={() => onCancel()}>
          <View
            style={[
              borders.rounded_8,
              layout.selfCenter,
              gutters.padding_20,
              gutters.paddingVertical_16,
              backgrounds.light,
              gutters.rowGap_12,
              { width: moderateScale(300), height: moderateScale(170) },
            ]}>
            <View
              style={[
                layout.row,
                gutters.marginHorizontal_20,
                layout.justifyBetween,
              ]}>
              <BaseText
                variant={TextVariant.L}
                textAlign={'center'}
                weight={TextWeight.Bold}>
                {type.title}
              </BaseText>
              <Pressable onPress={() => onCancel()}>
                <CloseIcon width={12} height={12} />
              </Pressable>
            </View>
            {showAlertStatus && (
              <>
                {type.title === ErrorMsgTypes.Error && (
                  <ErrorIcon style={layout.selfCenter} />
                )}
                {type.title === ErrorMsgTypes.Info && (
                  <InfoIcon style={layout.selfCenter} />
                )}
                {type.title === ErrorMsgTypes.Success && (
                  <SuccessIcon style={layout.selfCenter} />
                )}
                <BaseText variant={TextVariant.M} textAlign={'center'}>
                  {getAlertMsg()}
                </BaseText>
              </>
            )}
          </View>
        </Modal>
      )}
    </View>
  );
};
export default AppAlert;
