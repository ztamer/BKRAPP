import { GlobalLoader } from '@/components/molecules';
import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import { getLoansListAction } from '@/store/localStore/loanStore/action';
import { PaymentScreenProps } from '@/types/navigation';
import { PaymentStatus } from '@/types/schemas/paymentStatus';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useDispatch } from 'react-redux';
import * as env from '../../../../env.json';

const CardVerificationScreen = ({
  route,
  navigation,
}: PaymentScreenProps<Pages.CARD_VERIFICATION_PAGE>) => {
  const webViewRef = useRef<WebView>(null);
  const { user: userObject } = useCurrentUser();
  const { amount, token, loanId } = route.params;
  const [isLoading, setIsLoading] = useState(false);
  const [masterCardPaymentStatus, setMasterCardPaymentStatus] =
    useState<null | PaymentStatus>(null);
  const dispatch = useDispatch();
  const init = async () => {
    await new Promise(resolve => {
      setTimeout(() => {
        resolve(true);
      }, 5000);
    });
  };

  useEffect(() => {
    if (masterCardPaymentStatus) {
      init().finally(() => {
        setIsLoading?.(false);
        if (masterCardPaymentStatus === PaymentStatus.SUCCESS) {
          if (
            userObject &&
            'userApp' in userObject &&
            userObject.userApp?.user?.identityNumber
          ) {
            dispatch(
              getLoansListAction({
                nid: userObject?.userApp?.user?.identityNumber,
              }),
            );
          }
          navigation?.navigate(Pages.PAYMENT_CONFIRMATION, {
            enteredPaymentAmount: amount?.toString(),
          });
        } else {
          navigation?.goBack();
          Alert.alert('Payment Failed', 'Payment was not successful');
        }
      });
    }
  }, [masterCardPaymentStatus]);

  const injectedJS = `
    (function() {
      function checkPreTag() {
      const iframe = document.getElementById('challengeFrame')
      const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
      const preTag = iframeDocument.getElementsByTagName('pre')[0];
      if (preTag) {
          const response = JSON.parse(preTag.innerHTML);
          window.ReactNativeWebView.postMessage(JSON.stringify({type: response?.paymentStatus}));
        } else {
          setTimeout(checkPreTag, 1000); // Retry after 500ms if the element is not yet available
        }
      }
      checkPreTag();
    })();
  `;

  return (
    <SafeScreen>
      {userObject &&
        'userApp' in userObject &&
        userObject.userApp?.user?.name && (
          <WebView
            ref={webViewRef}
            source={{
              uri: `${env.GATEWAY_URL}/public/payment/view/html/pwt?username=${userObject?.userApp?.user?.name}&token=${token}&amount=${amount}&financeRequestId=${loanId}`,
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
            renderLoading={() => <GlobalLoader displayLoader />}
            onMessage={(event: WebViewMessageEvent) => {
              const message = JSON.parse(event.nativeEvent.data);
              const paymentStatus = (
                message?.type as string
              )?.toUpperCase() as PaymentStatus;
              LoggerService.log(
                '🚀 ~ CardVerificationScreen ~ message:',
                message,
              );
              if (paymentStatus) {
                setMasterCardPaymentStatus(paymentStatus);
              }
            }}
            onNavigationStateChange={() => {
              setIsLoading(true);
              webViewRef.current?.injectJavaScript(injectedJS);
            }}
          />
        )}

      <ProcessPaymentLoader isVisible={isLoading} />
    </SafeScreen>
  );
};

export default CardVerificationScreen;
