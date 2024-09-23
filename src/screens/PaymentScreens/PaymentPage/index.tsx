import { GlobalLoader } from '@/components/molecules';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import useLoanInstallments from '@/hooks/useLoanInstallments';
import {
  makeNewCardPaymentAction,
  resetInitiatePaymentAction,
} from '@/store/localStore/loanStore/action';
import {
  getPaymentFailureSelector,
  getPaymentInitiatorSelector,
  getPaymentLoadingSelector,
  getPaymentResponsePayloadSelector,
} from '@/store/localStore/loanStore/selectors';
import { UserLoansScreenProps } from '@/types/navigation';
import { PaymentStatus } from '@/types/schemas/paymentStatus';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useRef, useState } from 'react';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import * as env from '../../../../env.json';

type PaymentType = 'success' | 'cancel' | 'error';

const PaymentPage = ({
  navigation,
  route,
}: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const dispatch = useDispatch();
  const { saveCard = false } = route.params;
  const webViewRef = useRef<WebView>(null);
  const payloadSuccessPayload = useSelector(getPaymentResponsePayloadSelector);
  const hasPaymentFailed = useSelector(getPaymentFailureSelector);
  const [paymentProcessStatus, setPaymentProcessStatus] =
    useState<null | PaymentType>(null);
  const isPaymentProcessing = useSelector(getPaymentLoadingSelector);
  const [isLoading, setIsLoading] = useState(false);
  const { loanId } = useLoanInstallments();

  const init = async () => {
    await new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 5000);
    });
  };

  useEffect(() => {
    if (payloadSuccessPayload && intObjPayment) {
      init().finally(() => {
        setIsLoading?.(false);

        if (
          payloadSuccessPayload?.paymentStatus === PaymentStatus.SUCCESS ||
          (paymentProcessStatus === 'success' && hasPaymentFailed)
        ) {
          dispatch(resetInitiatePaymentAction());
          navigation?.navigate(Pages.PAYMENT_CONFIRMATION);
        }
      });
    }
  }, [
    payloadSuccessPayload?.paymentStatus,
    paymentProcessStatus,
    hasPaymentFailed,
  ]);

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
          renderLoading={() => <GlobalLoader />}
          onMessage={(event: WebViewMessageEvent) => {
            const message = JSON.parse(event.nativeEvent.data);
            if (message?.type) {
              LoggerService.log('🚀 ~ PaymentPage ~ message:', message);
              setPaymentProcessStatus(message?.type as PaymentType);
              const paymentPayload = {
                successIndicator: message?.data?.resultIndicator,
                saveCard,
                isDefault: false,
                result: message?.type,
                financeRequestId: loanId,
              };
              setIsLoading(true);
              dispatch(makeNewCardPaymentAction(paymentPayload));
            }
          }}
        />
      )}

      <ProcessPaymentLoader isVisible={isPaymentProcessing || isLoading} />
    </SafeScreen>
  );
};

export default PaymentPage;
