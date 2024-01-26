import { useEffect, useState } from 'react';
import { View, Platform, Text, ActivityIndicator } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { ImageVariant } from '@/components/atoms';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { BuisnessProcessWrapper } from '@/components/template';
import { OCR_LUNCHING_PARAMS } from '@/config/valifyConfig';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import {
  errorGetScanDataAction,
  fetchOCRToken,
  successGetScanDataAction,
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
  const handleOCRErrors = async ({
    errorCode,
    errorMessage,
  }: {
    errorCode: any;
    errorMessage: any;
  }) => {
    switch (errorCode) {
      case 5002:
      case 5039:
        console.error('errorMessage ', errorMessage);
        await fetchOCRToken(dispatch);
        await launchOCR();
        break;
      case 7001:
        console.error('NO INTERNET ', errorMessage);
        setTimeout(() => {
          void launchOCR();
        }, 2000);
        break;
      case 7004:
        console.error('errorMessage ', errorMessage);
        await fetchOCRToken(dispatch); // TODO make different handler
        break;
      default:
        console.error('UNKOWEN OCR ERROR ', errorMessage);
        break;
    }
  };
  const launchOCR = async () => {
    const params = { ...OCR_LUNCHING_PARAMS, access_token: authToken };
    await startOCR(params)
      .then((ocrResponse: string) => {
        const response = JSON.parse(ocrResponse);
        const valifyValidityTest =
          response &&
          response?.nameValuePairs &&
          response?.nameValuePairs?.state === 'SUCCESS';
        if (valifyValidityTest) {
          const { nationalIdBack, nationalIdFront } =
            response.nameValuePairs.ocrResult.captures;
          if (!nationalIdBack || !nationalIdFront) {
            console.error(
              'Invalid OCR captures:',
              response.nameValuePairs.ocrResult.captures,
            );
          }
          dispatch(successGetScanDataAction(response));
          setIsLoading(true);
          navigation.navigate(Pages.VALIFY_RECAP_INFORMATION_SCREEN);
        } else {
          console.error('invalid ocr response ', response);
          dispatch(errorGetScanDataAction(response));
          const { errorCode, errorMessage } = response.nameValuePairs;
          void handleOCRErrors({
            errorCode,
            errorMessage,
          });
        }
      })
      .catch(error => console.log('OCR ERROR', error));
  };

  const onScanHandle = () => {
    if (APIS.PUBLIC.VALIFY.GET_VALIFY_DATA.useMock) {
      navigation.navigate(Pages.VALIFY_RECAP_INFORMATION_SCREEN);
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
