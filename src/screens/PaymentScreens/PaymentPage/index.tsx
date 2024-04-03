import React, { useEffect, useRef, useState } from 'react';
import { WebView } from 'react-native-webview';
import { useSelector } from 'react-redux';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const PaymentPage = ({}: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const initObjPayment = useSelector(getPaymentInitiatorSelector);
  const [webViewContent, setWebViewContent] = useState<string>('');
  const webViewRef = useRef<WebView>(null); // Reference to the WebView component
  useEffect(() => {
    if (initObjPayment && initObjPayment.id) {
      const htmlContent = `
      <html>
      <head>
        <title>Payment Page</title>
        <script src="https://fabmisr.gateway.mastercard.com/static/checkout/checkout.min.js"></script>
        <script>
          (function() {  
            console.log('START ---------');
            function errorCallback(error) {
              console.log('errorCallback ---', JSON.stringify(error));
            }
            
            function completeCallback(data) {
              console.log("SUCCESS", data);
            }
            
            function cancelCallback() {
              console.log('Payment cancelled');
            }
            
            Checkout.configure({
              session: {
                id: '${initObjPayment?.id as string}'
              },
              onError: errorCallback,
              onComplete: completeCallback,
              onCancel: cancelCallback
            });
    
            Checkout.showPaymentPage();
          })();
        </script>
      </head>
      <body>
          <div id="embed-target"> </div> 
      </body>
      </html>
    `;
      console.log('htmlContent ----------', htmlContent);
      setWebViewContent(htmlContent);
    }
  }, [initObjPayment]);
  return webViewContent ? (
    <WebView
      ref={webViewRef}
      originWhitelist={['*']}
      source={{ html: webViewContent }}
      javaScriptEnabled
      onError={syntheticEvent => {
        const { nativeEvent } = syntheticEvent;
        console.error('WebView error: ', nativeEvent);
      }}
      onHttpError={syntheticEvent => {
        const { nativeEvent } = syntheticEvent;
        console.error('WebView HTTP error: ', nativeEvent);
      }}
    />
  ) : null;
};

export default PaymentPage;
