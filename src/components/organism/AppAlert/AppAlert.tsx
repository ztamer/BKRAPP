import { useTranslation } from 'react-i18next';
import { useDispatch, useSelector } from 'react-redux';
import { AlertModule, LoaderModule } from '@/store/localStore';
import React, { useEffect, useRef, useState } from 'react';
import { ErrorMsgTypes } from '@/enums/CustomToast';
import Modal from 'react-native-modal';
import { Pressable, View } from 'react-native';
import {
  AppAlertInfoIcon,
  CloseIcon,
  InfoIcon,
  SuccessIcon,
} from '@/components/atoms/Icons';
import { BaseButton, BaseText, ImageVariant } from '@/components/atoms';
import { useTheme } from '@/theme';
import { moderateScale } from '@/helpers/dim';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { ErrorMessagePayload } from '@/store/localStore/alertStore/types';
import { getShowAlertSelector } from '@/store/localStore/alertStore/selectors';
import {
  BottomSheetContainer,
  CombinedHeaderLayout,
} from '@/components/template';
import { BottomSheetModal, BottomSheetView } from '@gorhom/bottom-sheet';
import useTimeout from '@/hooks/useTimeout';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';

const AppAlert = () => {
  const { t } = useTranslation(['common']);
  const { layout, borders, gutters, backgrounds, common, colors } = useTheme();
  const alert: ErrorMessagePayload = useSelector(
    AlertModule.selectors.getAlertSelector,
  );
  const { isRTL } = useLanguageOrientation();
  const setTimeout = useTimeout();
  const alertBottomSheet = useRef<BottomSheetModal>(null);
  // const alertCallBackFunction = useSelector(getCallBackFunction);
  const showAlertSelector = useSelector(getShowAlertSelector);

  const dispatch = useDispatch();
  const [type, setType] = useState({ title: 'Success', color: 'success' });

  // eslint-disable-next-line consistent-return
  const getAlertMsg = () => {
    if (alert) {
      switch (alert?.type) {
        case ErrorMsgTypes.Error: {
          switch (alert?.status) {
            case 401:
              return t('SessionExpired');
            case 400:
              return alert.message ?? t('BadRequest');
            default:
              return alert?.message ?? t('CommonError');
          }
        }
        case ErrorMsgTypes.Info:
          return alert?.message === 'No active task.'
            ? t('IN_PROGRESS')
            : alert?.message || '';
        case ErrorMsgTypes.Process:
          return alert?.message === 'OPENED'
            ? t('ALREADY_HAVE_LOAN_REQUEST')
            : alert?.message;
        default:
          return alert?.message;
      }
    }
  };

  const onCancel = () => {
    if (alert?.status === 403 || alert?.status === 401) {
      // globalState
      //   .getStore()
      //   .dispatch(AuthModule.actions.authLogoutRequestAction());
      dispatch(AlertModule.actions.hideAlertAction());
    } else if (alert?.status === 400 && alert?.businessCode === 'OTP.304') {
      dispatch(AlertModule.actions.hideAlertAction());
    } else {
      dispatch(AlertModule.actions.hideAlertAction());
    }
  };

  useEffect(() => {
    if (alert) {
      // hide loader in case global laoder was on run status
      dispatch(LoaderModule.actions.hideLoaderAction());
      switch (alert?.type) {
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
  }, [alert]);

  useEffect(() => {
    if (alert && alert.isBottomSheet && alertBottomSheet?.current) {
      alertBottomSheet?.current?.present();

      if (alert.duration) {
        setTimeout(() => {
          alertBottomSheet?.current?.close();
        }, alert.duration);
      }
    }
  }, [type, alert]);

  return (
    <View>
      {alert && (
        <BottomSheetContainer
          name={'ALERT_BOTTOM_SHEET'}
          ref={alertBottomSheet}
          enableDismissOnClose
          onDismiss={() => alertBottomSheet?.current?.close()}
          snapPoints={
            alert?.bottomSheetHeight
              ? [alert.bottomSheetHeight]
              : ['30%', '30%']
          }>
          <BottomSheetView
            style={[layout.crop, common.roundTopBox20, layout.flex_1]}>
            <CombinedHeaderLayout
              isLoading={false}
              handleClose={() => {
                alertBottomSheet?.current?.close();
              }}
              actionText={
                type.title === ErrorMsgTypes.Error ? t('ERROR') : alert.title
              }>
              <View
                style={[
                  layout.row,
                  layout.itemsCenter,
                  gutters.columnGap_10,
                  isRTL && layout.rowReverse,
                  gutters.marginHorizontal_40,
                ]}>
                {type.title === ErrorMsgTypes.Error && (
                  <ImageVariant
                    source={require('@/__mocks__/images/home/ErrorImage.png')}
                    style={[
                      layout.selfCenter,
                      { height: moderateScale(50), width: moderateScale(50) },
                    ]}
                  />
                )}
                {type.title === ErrorMsgTypes.Info && (
                  <InfoIcon
                    color={colors.primary}
                    style={layout.selfCenter}
                    height={30}
                    width={30}
                  />
                )}
                {type.title === ErrorMsgTypes.Success && (
                  <SuccessIcon style={layout.selfCenter} />
                )}
                <BaseText
                  variant={TextVariant.L}
                  textAlign={isRTL ? 'right' : 'left'}>
                  {alert.message ?? getAlertMsg()}
                </BaseText>
              </View>
            </CombinedHeaderLayout>
          </BottomSheetView>
        </BottomSheetContainer>
      )}

      {alert && !alert.isBottomSheet && (
        <Modal
          isVisible={showAlertSelector}
          onBackdropPress={() => !alert?.disableDismiss && onCancel()}>
          <View
            style={[
              borders.rounded_8,
              layout.selfCenter,
              gutters.padding_20,
              gutters.paddingVertical_16,
              backgrounds.light,
              gutters.rowGap_12,
              { width: moderateScale(300) },
            ]}>
            <View
              style={[
                layout.row,
                layout.justifyBetween,
                layout.fullWidth,
                isRTL && layout.rowReverse,
              ]}>
              <BaseText
                variant={TextVariant.L}
                textAlign={'center'}
                weight={TextWeight.Bold}>
                {t(type?.title, '')}
              </BaseText>
              {!alert?.disableDismiss && (
                <Pressable
                  style={[
                    layout.justifyCenter,
                    layout.itemsCenter,
                    {
                      width: moderateScale(35),
                      height: moderateScale(35),
                    },
                  ]}
                  onPress={() => onCancel()}>
                  <CloseIcon width={12} height={12} />
                </Pressable>
              )}
            </View>
            {alert && (
              <>
                {type.title === ErrorMsgTypes.Error && (
                  <ImageVariant
                    source={require('@/__mocks__/images/home/ErrorImage.png')}
                    style={[
                      layout.selfCenter,
                      { height: moderateScale(70), width: moderateScale(70) },
                    ]}
                  />
                )}
                {type.title === ErrorMsgTypes.Info && (
                  <AppAlertInfoIcon
                    style={layout.selfCenter}
                    height={120}
                    width={120}
                  />
                )}
                {type.title === ErrorMsgTypes.Success && (
                  <SuccessIcon style={layout.selfCenter} />
                )}

                {alert?.title && (
                  <BaseText variant={TextVariant.H1} textAlign={'center'}>
                    {alert?.title}
                  </BaseText>
                )}
                <BaseText variant={TextVariant.M} textAlign={'center'}>
                  {getAlertMsg()}
                </BaseText>
                {alert?.buttonAction && (
                  <BaseButton
                    label={alert?.buttonAction?.title ?? t('common:Done')}
                    style={layout.selfCenter}
                    onPress={() => {
                      alert?.buttonAction?.action?.();
                    }}
                  />
                )}
              </>
            )}
          </View>
        </Modal>
      )}
    </View>
  );
};
export default AppAlert;
