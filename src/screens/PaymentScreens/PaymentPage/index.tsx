import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { SafeScreen } from '@/components/template';
import { Navigator, Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import {
  getLoansListAction,
  makeNewCardPaymentAction,
  resetInitiatePaymentAction,
  resetMakePaymentState,
} from '@/store/localStore/loanStore/action';
import {
  getPaymentFailureSelector,
  getPaymentInitiatorSelector,
  getPaymentLoadingSelector,
  getPaymentResponsePayloadSelector,
} from '@/store/localStore/loanStore/selectors';
import { AppScreenProps } from '@/types/navigation';
import { PaymentStatus } from '@/types/schemas/paymentStatus';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import * as env from '../../../../env.json';
import LimeGlassAnimation from '@/components/molecules/GlobalLoader/LimeGlassAnimation';
import useSavedCards from '@/hooks/useSavedCards';
import { useFocusEffect } from '@react-navigation/native';

const PaymentPage = ({
  navigation,
  route,
}: AppScreenProps<Pages.PAYMENT_PAGE>) => {
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const dispatch = useDispatch();
  const {
    saveCard = false,
    isTestPayment = false,
    enteredPaymentAmount,
  } = route.params;
  const webViewRef = useRef<WebView>(null);
  const payloadSuccessPayload = useSelector(getPaymentResponsePayloadSelector);
  const hasPaymentFailed = useSelector(getPaymentFailureSelector);

  const [masterCardPaymentStatus, setMasterCardPaymentStatus] =
    useState<null | PaymentStatus>(null);
  const isPaymentProcessing = useSelector(getPaymentLoadingSelector);
  const [isLoading, setIsLoading] = useState(false);
  const [hasDispatchedPayment, setHasDispatchedPayment] = useState(false);
  const { loanId } = useLoanInstallments();
  const { user: currentUser } = useCurrentUser();
  const { getSavedCards } = useSavedCards();

  const init = async () => {
    await new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 5000);
    });
  };

  const onPaymentError = () => {
    Alert.alert('Payment Failed', 'Payment was not successful');
    if (isTestPayment || saveCard) {
      getSavedCards();
    }
    navigation.goBack();
  };

  useFocusEffect(
    React.useCallback(() => {
      return () => {
        dispatch(resetInitiatePaymentAction());
        dispatch(resetMakePaymentState());
      };
    }, [dispatch]),
  );

  useEffect(() => {
    if (payloadSuccessPayload || hasPaymentFailed) {
      init().finally(() => {
        setIsLoading(false);
        setHasDispatchedPayment(false);
        if (
          payloadSuccessPayload?.paymentStatus === PaymentStatus.SUCCESS ||
          (masterCardPaymentStatus === PaymentStatus.SUCCESS &&
            hasPaymentFailed)
        ) {
          if (isTestPayment) {
            dispatch(resetInitiatePaymentAction());
            navigation.navigate(Navigator.PROFILE, {
              screen: Pages.SAVED_CARDS_SCREEN,
            });
          } else {
            dispatch(resetMakePaymentState());
            //TODO: send card number to confirm screen
            navigation.navigate(Pages.PAYMENT_CONFIRMATION, {
              enteredPaymentAmount:
                intObjPayment?.amount ?? enteredPaymentAmount ?? '0',
            });
          }
          if (isTestPayment || saveCard) {
            getSavedCards();
          }
          if (currentUser?.userApp?.user?.identityNumber && !isTestPayment) {
            dispatch(getLoansListAction());
          }
        } else {
          onPaymentError();
        }
      });
    }
  }, [
    payloadSuccessPayload?.paymentStatus,
    masterCardPaymentStatus,
    hasPaymentFailed,
    currentUser?.userApp?.user?.identityNumber,
  ]);

  useEffect(() => {
    return () => {
      setHasDispatchedPayment(false);
      dispatch(resetInitiatePaymentAction());
      dispatch(resetMakePaymentState());
    };
  }, []);

  return (
    <SafeScreen>
      {intObjPayment?.sessionId && (
        <WebView
          ref={webViewRef}
          source={{
            uri: `${env.GATEWAY_URL}/public/payment/view/html/${intObjPayment?.sessionId}`,
          }}
          onError={(e: any) => {
            console.error(e);
          }}
          onHttpError={(e: any) => {
            console.error('httperror', e?.nativeEvent);
          }}
          javaScriptEnabled
          domStorageEnabled
          scalesPageToFit
          startInLoadingState
          allowFileAccess
          allowFileAccessFromFileURLs
          allowUniversalAccessFromFileURLs
          originWhitelist={['*']}
          incognito={false}
          mixedContentMode={'always'}
          renderLoading={() => <LimeGlassAnimation />}
          onMessage={(event: WebViewMessageEvent) => {
            const message = JSON.parse(event.nativeEvent.data);
            const paymentStatus = (
              message?.type as string
            )?.toUpperCase() as PaymentStatus;

            if (paymentStatus) {
              LoggerService.log('🚀 ~ PaymentPage ~ message:', message);

              // For non-CANCELED status, prevent handling if we've already dispatched payment
              if (
                hasDispatchedPayment &&
                paymentStatus !== PaymentStatus.CANCELED
              ) {
                return;
              }
              setMasterCardPaymentStatus(paymentStatus);
              if (paymentStatus === PaymentStatus.CANCELED) {
                if (isTestPayment) {
                  navigation.replace(Navigator.PROFILE, {
                    screen: Pages.SAVED_CARDS_SCREEN,
                  });
                } else {
                  navigation.replace(Pages.SELECT_PAYMENT_CARD, {
                    enteredPaymentAmount: intObjPayment?.amount,
                  });
                }
              } else {
                if (!hasDispatchedPayment) {
                  const paymentPayload = {
                    successIndicator: message?.data?.resultIndicator,
                    saveCard,
                    isDefault: saveCard,
                    result: paymentStatus,
                    financeRequestId: loanId,
                  };
                  setIsLoading(true);
                  setHasDispatchedPayment(true);
                  dispatch(makeNewCardPaymentAction(paymentPayload));
                }
              }
            }
          }}
        />
      )}

      <ProcessPaymentLoader isVisible={isPaymentProcessing || isLoading} />
    </SafeScreen>
  );
};

export default PaymentPage;
