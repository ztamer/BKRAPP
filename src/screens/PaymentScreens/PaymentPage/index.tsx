import React from 'react';
import { View } from 'react-native';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useSelector } from 'react-redux';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { moderateScale } from '@/helpers/dim';
import * as env from '../../../../env.json';

const PaymentPage = () => {
  const intObjPayment: string = useSelector(getPaymentInitiatorSelector);

  return (
    <View
      style={{
        height: SCREEN_HEIGHT - moderateScale(60),
        width: SCREEN_WIDTH,
      }}>
      <WebView
        source={{
          uri: `${env.GATEWAY_URL}/public/payment/view/html/${intObjPayment}`,
        }}
        onError={(e: any) => {
          console.log(e);
        }}
        onHttpError={(e: any) => {
          console.log('httperror', e?.nativeEvent);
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
        onMessage={(event: WebViewMessageEvent) => {
          const message = JSON.parse(event.nativeEvent.data);
          console.log('🚀 ~ PaymentPage ~ message:', message);
          if (message.type === 'error') {
            console.log('Received error from WebView:', message.data);
          } else if (message.type === 'success') {
            console.log('Received success from WebView:', message.data);
          } else if (message.type === 'cancel') {
            console.log('Received cancel from WebView');
          }
        }}
      />
    </View>
  );
};

export default PaymentPage;
