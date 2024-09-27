import { GlobalLoader } from '@/components/molecules';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { UserLoansScreenProps } from '@/types/navigation';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useRef, useState } from 'react';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useSelector } from 'react-redux';
import * as env from '../../../../env.json';

type PaymentType = 'success' | 'cancel' | 'error';

const CardVerificationScreen = ({
  route,
}: UserLoansScreenProps<Pages.CARD_VERIFICATION_PAGE>) => {
  const intObjPayment = useSelector(getPaymentInitiatorSelector);
  const webViewRef = useRef<WebView>(null);
  const { user: userObject } = useCurrentUser();
  const { amount, token } = route.params;
  const [paymentProcessStatus] = useState<null | PaymentType>(null);
  const [isLoading, setIsLoading] = useState(false);

  const init = async () => {
    await new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 5000);
    });
  };

  useEffect(() => {
    if (intObjPayment) {
      init().finally(() => {
        setIsLoading?.(false);
      });
    }
  }, [paymentProcessStatus]);
  return (
    <SafeScreen>
      {userObject?.userApp?.user?.name && (
        <WebView
          ref={webViewRef}
          source={{
            uri: `${env.GATEWAY_URL}/public/payment/view/html/pwt?username=${
              userObject?.userApp?.user?.name
            }&token=${token as string}&amount=${amount as string}`,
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
            LoggerService.log(
              '🚀 ~ CardVerificationScreen ~ message:',
              message,
            );
          }}
          onNavigationStateChange={state => {
            LoggerService.log(
              '🚀 ~ CardVerificationScreen ~ state change:',
              state,
            );
          }}
        />
      )}

      <ProcessPaymentLoader isVisible={isLoading} />
    </SafeScreen>
  );
};

export default CardVerificationScreen;
