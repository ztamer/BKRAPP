'use no memo';

/* eslint-disable no-restricted-imports */

import React, {
  FunctionComponent,
  useEffect,
  useRef,
  memo,
  useCallback,
} from 'react';
import WebView from 'react-native-webview';
import { Platform, View, PermissionsAndroid, StyleSheet } from 'react-native';
import DocumentPicker from 'react-native-document-picker';
import * as _ from 'lodash';
import globalApplicationContext from '@/store/globalApplicationContext';
import { formio as formioAr } from '@/translations/ar';
import { formio as formioEn } from '@/translations/en';
import { downloadPdf } from '@/services/downloadFile';
import * as env from '../../../../env.json';
import { LoggerService } from '@platform/rise-frontend-core';
import { OnboardingForms } from '@/enums/Workflows';
import useBackgroundAuth from '@/hooks/useBackgroundAuth';

interface Props {
  taskForm?: any;
  onSubmit?: any;
  submission?: any;
  onCustomEvent?: any;
  setWebViewHeight?: (data: any) => void;
  selectedLanguage?: string;
  bgColor?: string;
}

const FormIo: FunctionComponent<Props> = ({
  taskForm,
  onSubmit,
  submission,
  onCustomEvent,
  setWebViewHeight,
  selectedLanguage = 'en',
  bgColor = '#F8FCFC',
}) => {
  const { setShouldTriggerAuth } = useBackgroundAuth();

  const runFirst = `
  window.formIoPluginProperties = ${
    // eslint-disable-next-line @typescript-eslint/restrict-template-expressions,@typescript-eslint/unbound-method
    globalApplicationContext.getFormioPluginProperties
  };
  window.formioData = ${JSON.stringify(taskForm)}
  window.submission = ${JSON.stringify(submission ?? { data: {} })}
  window.languageParam = '${selectedLanguage}'
  window.enParam = ${JSON.stringify(formioEn)}
  window.arParam = ${JSON.stringify(formioAr)}
  window.formioBaseUrl = ${JSON.stringify(env.GATEWAY_URL)};
  window.bgColor= ${JSON.stringify(bgColor)}
  `;

  const reload = useCallback(() => {
    if (Platform.OS === 'android') {
      return webViewRef.current?.injectJavaScript('window.location.reload()');
    }
    return webViewRef.current?.reload();
  }, []);

  useEffect(() => {
    reload();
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

          if (eventType === 'onChange') {
            return;
          }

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
            case 'height':
              if (setWebViewHeight) {
                setWebViewHeight(200);
              }
              break;

            case 'customEvent':
              onCustomEvent(receivedData?.data?.type, receivedData?.data);
              break;
            case 'lastYearSchoolNameBottomSheet':
              onCustomEvent(receivedData?.eventType, receivedData?.data);
              break;
            case 'lastEducationLevelBottomSheet':
              onCustomEvent(receivedData?.eventType, receivedData?.data);
              break;
            case 'maritalStatusBottomSheet':
              onCustomEvent(receivedData?.eventType, receivedData?.data);
              break;
            case 'suppressBiometric':
              setShouldTriggerAuth(false);
              break;

            default:
              LoggerService.log('received msg from formIO webView', eventType);
          }
        }}
        style={[{ backgroundColor: bgColor }]}
        scalesPageToFit
        startInLoadingState
        injectedJavaScriptBeforeContentLoaded={runFirst}
        domStorageEnabled
        allowFileAccess
        geolocationEnabled
        allowsInlineMediaPlayback
        allowFileAccessFromFileURLs
        allowUniversalAccessFromFileURLs
        showsVerticalScrollIndicator={false}
        mediaPlaybackRequiresUserAction
        mixedContentMode={'always'}
        onError={er => {
          console.error('🚀 ~ er:', er);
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
    backgroundColor: 'rgba(249, 251, 234, 1)',
  },
});

export default memo(FormIo, (prev, curr) =>
  curr.taskForm.name === OnboardingForms.PAYMENT_PLAN
    ? false
    : _.isEqual(prev.taskForm, curr.taskForm) &&
      _.isEqual(prev.submission?.data, curr.submission?.data) &&
      prev.selectedLanguage === curr.selectedLanguage,
);
