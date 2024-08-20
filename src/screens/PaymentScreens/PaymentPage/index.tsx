import { moderateScale } from '@/helpers/dim';
import { makeNewCardPaymentAction } from '@/store/localStore/loanStore/action';
import { getPaymentInitiatorSelector } from '@/store/localStore/loanStore/selectors';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import React from 'react';
import { View } from 'react-native';
import WebView, { WebViewMessageEvent } from 'react-native-webview';
import { useDispatch, useSelector } from 'react-redux';
import * as env from '../../../../env.json';
import { LoggerService } from '@platform/rise-frontend-core';

const PaymentPage = () => {
  const intObjPayment: string = useSelector(getPaymentInitiatorSelector);
  const dispatch = useDispatch();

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
        onMessage={(event: WebViewMessageEvent) => {
          const message = JSON.parse(event.nativeEvent.data);
          LoggerService.log('🚀 ~ PaymentPage ~ message:', message);
          if (message.type === 'error') {
            console.error('Received error from WebView:', message.data);
          } else if (message.type === 'success') {
            LoggerService.log('Received success from WebView:', message.data);
            const paymentPayload = {
              successIndicator: message?.data?.resultIndicator,
              saveCard: false,
              isDefault: false,
            };
            dispatch(makeNewCardPaymentAction(paymentPayload));
          } else if (message.type === 'cancel') {
            LoggerService.log('Received cancel from WebView');
          }
        }}
      />
    </View>
  );
};

export default PaymentPage;
