import React from 'react';
import { UserLoansScreenProps } from '@/types/navigation';
import { Pages } from '@/enums/Pages';
import { View } from 'react-native';
import { SCREEN_HEIGHT, SCREEN_WIDTH } from '@gorhom/bottom-sheet';
import WebView, { WebViewMessageEvent } from 'react-native-webview';

const PaymentPage = ({ route }: UserLoansScreenProps<Pages.PAYMENT_PAGE>) => {
  const { sessionID } = route.params;

  return (
    <View
      style={{
        height: SCREEN_HEIGHT,
        width: SCREEN_WIDTH,
      }}>
      <WebView
        source={{
          uri: `https://qg857.wiremockapi.cloud/mastercard?id=${sessionID}`, // TODO: Update the link later but keep the sessionID
        }}
        javaScriptEnabled
        domStorageEnabled
        scalesPageToFit
        startInLoadingState
        allowFileAccess
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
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
