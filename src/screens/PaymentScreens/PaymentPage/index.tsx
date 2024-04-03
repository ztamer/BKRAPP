import React, { useEffect, useState } from 'react';
import { WebView } from 'react-native-webview';
import { useSelector } from 'react-redux';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';

const PaymentPage = ({}: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const initObjPayment = useSelector(getPaymentInitiatorSelector);
  const [sessionId, setSessionId] = useState<string | null>('');

  useEffect(() => {
    if (initObjPayment && initObjPayment.id) {
      setSessionId(initObjPayment.id as string);
    }
  }, [initObjPayment]);

  useEffect(() => {
    console.log('sessionId:', sessionId);
  }, [sessionId]);

  useEffect(() => {
    console.log('initObjPayment:', initObjPayment);
  }, [initObjPayment]);

  useEffect(() => {
    if (sessionId) {
      const htmlContent = `
      <html>
      <head>
        <title>Payment Page</title>
        <script src='https://fabmisr.gateway.mastercard.com/static/checkout/checkout.min.js'></script>
        <script>
          (function() {          
            function errorCallback(error) {
              console.log('errorCallback ---', JSON.stringify(error));
            }
            
            function completeCallback(data) {
              console.log("SUCCESS", data);
            }
            
            function cancelCallback() {
              console.log('Payment cancelled');
            }
            
            // Configure the Checkout with the session ID
            Checkout.configure({
              session: {
                id: '${sessionId}'
              },
              onError: errorCallback,
              onComplete: completeCallback,
              onCancel: cancelCallback
            });
    
            // Call Checkout.showPaymentPage() after configuring Checkout
            Checkout.showPaymentPage();
          })();
        </script>
      </head>
      <body>
          <div id='embed-target'> </div> 
      </body>
      </html>
    `;

      console.log('htmlContent ----------', htmlContent);

      // Load WebView with the generated HTML content
      setWebViewContent(htmlContent);
    }
  }, [sessionId]);

  const [webViewContent, setWebViewContent] = useState<string>('');

  return sessionId ? (
    <WebView
      originWhitelist={['*']}
      source={{ html: webViewContent }}
      javaScriptEnabled
    />
  ) : null;
};

export default PaymentPage;
