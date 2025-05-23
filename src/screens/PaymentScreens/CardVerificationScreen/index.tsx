import ProcessPaymentLoader from '@/components/molecules/GlobalLoader/ProcessPaymentLoader';
import { SafeScreen } from '@/components/template';
import { Pages } from '@/enums/Pages';
import { useCurrentUser } from '@/hooks/useCurrentUser';
import {
  getLoansListAction,
  resetInitiatePaymentAction,
} from '@/store/localStore/loanStore/action';
import { PaymentScreenProps } from '@/types/navigation';
import { PaymentStatus } from '@/types/schemas/paymentStatus';
import { LoggerService } from '@platform/rise-frontend-core';
import React, { useEffect, useRef, useState } from 'react';
import { Alert } from 'react-native';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import { LookupModule } from '@/store/localStore';
import LimeGlassAnimation from '@/components/molecules/GlobalLoader/LimeGlassAnimation';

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

  const lookupData = useSelector(LookupModule.selectors.lookupSelector);
  const baseUrl =
    lookupData?.find(item => item?.key === 'base_url')?.value || null;

  useEffect(() => {
    dispatch(
      LookupModule.actions.getLookupAction({
        category: 'payment_gateway_config',
        name: 'payment_gateway_config_params',
      }),
    );
  }, []);

  useEffect(() => {
    if (masterCardPaymentStatus) {
      init().finally(() => {
        setIsLoading?.(false);
        if (masterCardPaymentStatus === PaymentStatus.SUCCESS) {
          if (userObject && userObject.userApp?.user?.identityNumber) {
            dispatch(getLoansListAction());
          }
          dispatch(resetInitiatePaymentAction());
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
      const iframe = document.getElementById('challengeFrame');
      
      // Ensure iframe exists and is fully loaded
      if (iframe && iframe.contentDocument) {
        const iframeDocument = iframe.contentDocument || iframe.contentWindow.document;
        
        // Ensure iframeDocument and the <pre> tag exist
        const preTag = iframeDocument.getElementsByTagName('pre')[0];
        
        if (preTag) {
          try {
            const response = JSON.parse(preTag.innerHTML);
            if (response?.paymentStatus) {
              window.ReactNativeWebView.postMessage(JSON.stringify({type: response.paymentStatus}));
            }
          } catch (error) {
            console.error('Error parsing JSON:', error);
          }
        } else {
          setTimeout(checkPreTag, 1000); // Retry after 1000ms if the <pre> tag is not found
        }
      } else {
        console.warn('Iframe or iframe content not available yet.');
        setTimeout(checkPreTag, 1000); // Retry after 1000ms if iframe is not available
      }
    }
    checkPreTag();
  })();
`;

  return (
    <SafeScreen>
      {userObject &&
        userObject.userApp?.user?.name &&
        lookupData &&
        baseUrl && (
          <WebView
            ref={webViewRef}
            source={{
              uri: `${baseUrl}/public/payment/view/html/pwt?username=${userObject?.userApp?.user?.name}&token=${token}&amount=${amount}&financeRequestId=${loanId}`,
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
              LoggerService.log(
                '🚀 ~ CardVerificationScreen ~ message:',
                message,
              );
              if (paymentStatus) {
                setMasterCardPaymentStatus(paymentStatus);
                setIsLoading(true);
              }
            }}
            onNavigationStateChange={() => {
              webViewRef.current?.injectJavaScript(injectedJS);
            }}
          />
        )}

      <ProcessPaymentLoader isVisible={isLoading} />
    </SafeScreen>
  );
};

export default CardVerificationScreen;
