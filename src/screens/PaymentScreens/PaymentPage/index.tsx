import React, { useEffect, useState } from 'react';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import WebView from 'react-native-webview';
import { BaseText } from '@/components/atoms';
import { View } from 'react-native';
import { openBrowserAsync } from 'expo-web-browser';

const PaymentPage = ({ route }: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const { sessionID } = route.params;
  const [htmlContent, setHtmlContent] = useState<string>('');
  useEffect(() => {
    console.log('sessionID-----', sessionID);
    const updatedHtmlContent = `
    <html>
      <head>
        <script src="https://fabmisr.gateway.mastercard.com/static/checkout/checkout.min.js" data-error="errorCallback" data-cancel="cancelCallback" data-complete="completeCalback"></script>
        <script type="text/javascript">
          function errorCallback(error) {
            console.log('errorCallback -----',JSON.stringify(error));
            window.dispatchEvent(new CustomEvent('mastercardCheckoutError', { detail: error }));
          }
          function completeCalback(data) {
            console.log("SUCCESS", data);
            window.dispatchEvent(new CustomEvent('mastercardCheckoutSuccess', { detail: data }));
          }
          function cancelCallback() {
            console.log('Payment cancelled');
          }
          window.onload = function() {
            Checkout.configure({
              session: { 
                id: '${sessionID}'
              }
            });
            Checkout.showPaymentPage();
          };
        </script>
      </head>
      <body>
        <div id="embed-target"></div>
      </body>
    </html>
 `;
    setHtmlContent(updatedHtmlContent);
    console.log('updatedHtmlContent ---', htmlContent);
    const url = `https://qg857.wiremockapi.cloud/mastercard?sessionID=${sessionID}`;
    void openBrowserAsync(url);
  }, [sessionID, htmlContent]);
  const injectedJavaScript = `
    window.localStorage = window.localStorage || {};
    window.localStorage.setItem = function(key, value) {
      window.localStorage[key] = value;
    };
    window.localStorage.getItem = function(key) {
      return window.localStorage[key];
    };
    window.sessionStorage = window.sessionStorage || {};
    window.sessionStorage.setItem = function(key, value) {
      window.sessionStorage[key] = value;
    };
    window.sessionStorage.getItem = function(key) {
      return window.sessionStorage[key];
    };
    true; // Note: this is required to return a value
 `;

  return (
    <View>
      {htmlContent !== '' ? (
        <WebView
          source={{ html: htmlContent }}
          javaScriptEnabled
          domStorageEnabled
          injectedJavaScript={injectedJavaScript}
        />
      ) : (
        // <Button title={'Open in Browser'} onPress={openInBrowser} />
        <BaseText>No content</BaseText>
      )}
    </View>
  );
};

export default PaymentPage;
