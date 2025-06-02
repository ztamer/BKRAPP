import ReactNativeBlobUtil, {
  ReactNativeBlobUtilConfig,
} from 'react-native-blob-util';
import { Platform } from 'react-native';
import i18n from 'i18next';

type Methods =
  | 'POST'
  | 'GET'
  | 'DELETE'
  | 'PUT'
  | 'PATCH'
  | 'post'
  | 'get'
  | 'delete'
  | 'put'
  | 'patch';

type ExtraOptions<T> = {
  method?: Methods;
  payload?: T;
  name?: string;
};
export const downloadPdf = async <T>(
  pdfUrl: string,
  options: ExtraOptions<T> = {},
): Promise<void> => {
  try {
    const { dirs } = ReactNativeBlobUtil.fs;
    const currentDate = new Date();
    const formattedDate = currentDate.toISOString().slice(0, 10);
    const formattedTime = currentDate
      .toISOString()
      .slice(11, 19)
      .replace(/:/g, '-');

    const fileName = `${
      options?.name ?? 'file'
    }-${formattedDate}-${formattedTime}`;

    const pdfPath = `${
      Platform.OS === 'ios' ? dirs.DocumentDir : dirs.DownloadDir
    }/${fileName}.pdf`;

    const configOption: ReactNativeBlobUtilConfig = Platform.select({
      ios: {
        fileCache: true,
        appendExt: 'pdf',
        path: pdfPath,
      },
      default: {
        fileCache: true, // Changed to true to ensure we save to app directory first
        appendExt: 'pdf',
        path: pdfPath,
        addAndroidDownloads: {
          notification: true,
          title: fileName,
          path: pdfPath,
          mime: 'application/pdf',
          description: 'Downloading PDF',
          mediaScannable: true,
        },
      },
    });

    await ReactNativeBlobUtil.config(configOption)
      .fetch(
        options.method ?? 'GET',
        encodeURI(pdfUrl),
        {
          'Content-Type': 'application/json',
          'Cache-Control': 'no-store',
          'Accept-Language': i18n.language,
        },
        options?.payload && JSON.stringify(options?.payload),
      )
      .then(async res => {
        if (Platform.OS === 'ios') {
          await ReactNativeBlobUtil.ios.openDocument(res.path());
        } else {
          await ReactNativeBlobUtil.android.actionViewIntent(
            res.path(),
            'application/pdf',
          );
        }
      });
  } catch (error) {
    __DEV__ && console.error('Error downloading PDF:', error);
  }
};
