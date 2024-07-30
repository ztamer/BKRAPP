import React, { FunctionComponent, useEffect, useRef } from 'react';
import WebView from 'react-native-webview';
import { Platform, View, PermissionsAndroid, StyleSheet } from 'react-native';
import i18n from 'i18next';
import DocumentPicker from 'react-native-document-picker';

import globalApplicationContext from '@/store/globalApplicationContext';
import { formio as formioAr } from '@/translations/ar';
import { formio as formioEn } from '@/translations/en';
import { downloadPdf } from '@/services/downloadFile';
import { useTheme } from '@/theme';
import * as env from '../../../../env.json';

interface Props {
  taskForm?: any;
  onSubmit?: any;
  submission?: any;
  onCustomEvent?: any;
  onChange?: (event: any) => void;
  setWebViewHeight?: (data: any) => void;
  bgColor?: string;
}

const FormIo: FunctionComponent<Props> = ({
  taskForm,
  onSubmit,
  submission,
  onCustomEvent,
  onChange,
  setWebViewHeight,
  bgColor = '#fff',
}) => {
  const { layout } = useTheme();
  const runFirst = `
  window.formIoPluginProperties = ${
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions,@typescript-eslint/unbound-method
    globalApplicationContext.getFormioPluginProperties
  };
  window.formioData = ${JSON.stringify(taskForm)}
  window.submission = ${JSON.stringify(submission ?? { data: {} })}
  window.languageParam = '${i18n.language}'
  window.enParam = ${JSON.stringify(formioEn)}
  window.arParam = ${JSON.stringify(formioAr)}
  window.formioBaseUrl = ${JSON.stringify(env.GATEWAY_URL)};
  window.bgColor= ${JSON.stringify(bgColor)}
  `;

  useEffect(() => {
    webViewRef.current?.reload();
  }, [submission]);

  const selectFile = async (event: any) => {
    try {
      const result = await DocumentPicker?.pickSingle({
        presentationStyle: 'fullScreen',
      });
      webViewRef?.current?.injectJavaScript(
        `setFile(${JSON.stringify(event)},${JSON.stringify(result)})`,
      );
    } catch (err) {
      console.warn(err);
    }
  };
  const requestFilePermission = async (event: any) => {
    if (Platform.OS === 'android') {
      const granted = await PermissionsAndroid.request(
        PermissionsAndroid.PERMISSIONS.READ_EXTERNAL_STORAGE,
      );
      if (granted === PermissionsAndroid.RESULTS.GRANTED) {
        void selectFile(event);
      }
    } else if (Platform.OS === 'ios') {
      void selectFile(event);
    }
  };
  const downloadFiles = async (downloadUrl: string, name: string) => {
    // add read, write permissions
    const granted = await PermissionsAndroid.request(
      PermissionsAndroid.PERMISSIONS.WRITE_EXTERNAL_STORAGE,
    );
    if (granted === PermissionsAndroid.RESULTS.GRANTED) {
      await downloadPdf(downloadUrl, { name });
    }
  };
  const webViewRef = useRef<WebView>(null);
  return (
    <View style={styles.containerForm}>
      <WebView
        ref={webViewRef}
        originWhitelist={['*']}
        javaScriptEnabled
        source={{
          uri:
            Platform.OS === 'android'
              ? 'file:///android_asset/www/index.html'
              : 'Web.bundle/www/index.html',
        }}
        onMessage={data => {
          const receivedData = JSON.parse(data.nativeEvent.data);
          const { eventType } = receivedData;
          console.log('eventType ---', eventType);
          switch (eventType) {
            case 'submit':
              onSubmit(receivedData.submission.data);
              break;
            case 'resumeLoanProcess':
              onCustomEvent(receivedData);
              break;
            case 'upload_documents':
              // const event = receivedData.event;
              // requestFilePermission(event);
              onCustomEvent(receivedData);
              break;
            case 'upload_contract':
              // const event = receivedData.event;
              // requestFilePermission(event);
              onCustomEvent(receivedData);
              break;
            case 'download_file':
              void downloadFiles(
                (receivedData.data.url as string) ?? '',
                (receivedData?.data?.name as string) ?? '',
              );
              break;
            case 'file':
              void requestFilePermission(receivedData.event);
              break;
            case 'onChange':
              if (onChange) {
                onChange(receivedData);
              }
              break;
            case 'height':
              if (setWebViewHeight) {
                setWebViewHeight(200);
              }
              break;

            case 'customEvent':
              console.log('custom ---', receivedData?.data?.type);
              // onCustomEvent(receivedData?.data?.type);
              break;

            case 'editMaritalStatus':
              console.log('custom ---', receivedData?.data?.type);
              onCustomEvent(receivedData);
              break;

            default:
              console.log('received msg from formIO webView', eventType);
          }
        }}
        style={[
          layout.fullHeight,
          layout.fullWidth,
          { backgroundColor: bgColor },
        ]}
        scalesPageToFit
        startInLoadingState
        injectedJavaScriptBeforeContentLoaded={runFirst}
        domStorageEnabled
        allowFileAccess
        geolocationEnabled
        allowsInlineMediaPlayback
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
        mediaPlaybackRequiresUserAction
        mixedContentMode={'always'}
        onError={er => {
          console.log('🚀 ~ er:', er);
        }}
        onFileDownload={({ nativeEvent: { downloadUrl } }) => {
          void downloadPdf(downloadUrl);
        }}
      />
    </View>
  );
};
const styles = StyleSheet.create({
  containerForm: {
    width: '100%',
    height: '100%',
    zIndex: 10,
    backgroundColor: 'rgba(249, 251, 234, 1)',
  },
});

export default FormIo;
