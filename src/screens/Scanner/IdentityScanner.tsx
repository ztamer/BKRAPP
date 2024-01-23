import { useEffect, useState } from 'react';
import { View, Platform, Text, ActivityIndicator } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { ImageVariant } from '@/components/atoms';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { BuisnessProcessWrapper } from '@/components/template';
import { OCR_LUNCHING_PARAMS, OcrDocumentTypes } from '@/config/valifyConfig';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import {
  fetchOCRData,
  fetchOCRToken,
  ScanPayload,
} from '@/store/localStore/valifyStore/action';
import { useDispatch, useSelector } from 'react-redux';
import { getValifyTokenSelector } from '@/store/localStore/valifyStore/selectors';
import { APIS } from '@/config/endPoints';

type ScannerScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.SCANNER_SCREEN
>;
function IdentityScanner() {
  const { gutters, layout, fonts, images } = useTheme();
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { t } = useTranslation(['scanner']);
  const navigation = useNavigation<ScannerScreenNavigationProp>();
  const token = useSelector(getValifyTokenSelector);
  const dispatch = useDispatch();

  useEffect(() => {
    void requestCameraPermission();
    if (token) {
      setAuthToken(token as string);
    } else {
      void fetchOCRToken(dispatch);
    }
  }, [token]);
  const requestCameraPermission = async () => {
    try {
      const cameraPermissionStatus = await check(
        Platform.OS === 'android'
          ? PERMISSIONS.ANDROID.CAMERA
          : PERMISSIONS.IOS.CAMERA,
      );
      if (cameraPermissionStatus === RESULTS.GRANTED) {
        console.log('Camera permission already granted1');
      } else if (cameraPermissionStatus === RESULTS.DENIED) {
        const requestResult = await request(
          Platform.OS === 'android'
            ? PERMISSIONS.ANDROID.CAMERA
            : PERMISSIONS.IOS.CAMERA,
        );
        if (requestResult === RESULTS.GRANTED) {
          console.log('Camera permission granted after request');
        } else {
          console.log('Camera permission denied after request');
        }
      } else {
        console.log('Camera permission status:', cameraPermissionStatus);
      }
    } catch (error) {
      console.error('Error requesting camera permission:', error);
    }
  };
  const handleOCRErrors = ({
    errorCode,
    errorMessage,
  }: {
    errorCode: any;
    errorMessage: any;
  }) => {
    switch (errorCode) {
      case 5039:
        console.error('errorMessage ', errorMessage);
        void fetchOCRToken(dispatch);
        break;
      case 7004:
        console.error('errorMessage ', errorMessage);
        void fetchOCRToken(dispatch); // TODO make different handler
        break;
      default:
        console.error('UNKOWEN OCR ERROR ', errorMessage);
        break;
    }
  };
  const launchOCR = async () => {
    const params = { ...OCR_LUNCHING_PARAMS, access_token: authToken };
    await startOCR(params)
      .then((response: any) => {
        if (response && response.nameValuePairs) {
          if (response.nameValuePairs.state === 'FAILURE') {
            const { errorCode, errorMessage } = response.nameValuePairs;
            handleOCRErrors({
              errorCode,
              errorMessage,
            });
          } else {
            const { nationalIdBack, nationalIdFront } =
              response.nameValuePairs.ocrResult.captures;
            if (!nationalIdBack || !nationalIdFront) {
              console.error(
                'Invalid OCR captures:',
                response.nameValuePairs.ocrResult.captures,
              );
            }
            void handleFetchOCRData(
              nationalIdFront as string,
              nationalIdBack as string,
            );
            setIsLoading(true);
          }
        } else {
          console.error('invalid ocr response ', response);
        }
      })
      .catch(error => console.log('OCR ERROR', error));
  };

  const handleFetchOCRData = async (
    front_id_img: string,
    back_id_img: string,
  ) => {
    const payload: ScanPayload = {
      documentType: OcrDocumentTypes.Egyptian_National_ID,
      verifyDocument: true,
      body: {
        frontImg: front_id_img,
        backImg: back_id_img,
      },
    };
    await fetchOCRData(dispatch, payload)
      .then(response => {
        console.log('DATA FETCHED SUCCESSFULLY ', response);
        navigation.navigate(Pages.ADDITIONAL_INFORMATION_SCREEN);
      })
      .catch(error => {
        console.error('ERROR FETCHING OCR DATA', error);
      });
    setIsLoading(false);
  };
  const onScanHandle = () => {
    if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
      void handleFetchOCRData('', '');
    } else if (authToken) {
      void launchOCR();
    }
  };

  return (
    <BuisnessProcessWrapper showLanguageButton={false}>
      {isLoading ? (
        <View style={[layout.flex_1, layout.justifyCenter]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          <View style={[layout.colVCenter]}>
            <ImageVariant
              source={images.scan.scan_illustration}
              style={gutters.marginVertical_16}
            />
            <Text
              style={[
                fonts.size_24,
                fonts.bold,
                fonts.dark,
                layout.center,
                gutters.marginVertical_16,
              ]}>
              {t('scanner:subtitle')}
            </Text>
            <Text style={[fonts.alignCenter, fonts.dark]}>
              {t('scanner:scanBtn')}
            </Text>
          </View>
          <BaseButton
            onPress={onScanHandle}
            label={t('scanner:subtitle')}
            style={[gutters.marginVertical_80]}
            width={moderateScale(259)}
            height={moderateScale(39)}
          />
        </>
      )}
    </BuisnessProcessWrapper>
  );
}
export default IdentityScanner;
