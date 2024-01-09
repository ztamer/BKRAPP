import { useEffect, useState } from 'react';
import { View, Platform, Text, ActivityIndicator } from 'react-native';
import authenticateUser from '@/services/valify/authentication';
import fetchOCRScanData from '@/services/valify/fetchData';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { ImageVariant } from '@/components/atoms';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { BuisnessProcessWrapper } from '@/components/template';
import { VALIFY_BASE_URL, BUNDLE_KEY } from '@/config/valifyConfig';
import { OCRObject, AuthResponse } from '@/types/schemas/valify';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Pages } from '@/enums/Pages';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';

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
  const authenticateAndFetchOCRData = async () => {
    try {
      const authData: AuthResponse = await authenticateUser({
        username: 'proxym-group._integration_bundle',
        password: 'WDOcmACSHUykR1f2',
        client_id: 'sfeW7L4bClpahRGwFDTFZ9mRMJbd7wnohP0LWFg1',
        client_secret:
          'vmxkjIhBTSHvcAeEYxfYiXrRLhael5x1874kCiFfBfXOxFQbDWEDwsymr0PfQczO39jQsdSHklpufxR5xaaHWHa2MCWJ1xV0sJpenNidJK3k27ebJoh2ateGUUAfQFlf',
        grant_type: 'password',
      });
      setAuthToken(authData?.access_token);
    } catch (error) {
      console.error('Error during authentication and OCR data fetch:', error);
    }
  };

  useEffect(() => {
    void requestCameraPermission();
  }, []);
  useEffect(() => {
    if (authToken) {
      void launchOCR();
    }
  }, [authToken]);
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
  const launchOCR = async () => {
    const params = {
      access_token: authToken,
      base_url: VALIFY_BASE_URL,
      bundle_key: BUNDLE_KEY,
      language: 'en',
      data_validation: true,
      return_data_validation_error: true,
      review_data: true,
      capture_only_mode: false,
      primary_color: '#0000FF',
      headers: {},
      enable_logging: true,
    };
    await startOCR(params).then(
      value => {
        const s: string = value.toString();
        const json = JSON.parse(s);
        if (json?.nameValuePairs?.state === 'SUCCESS') {
          const { nationalIdBack } = json.nameValuePairs.ocrResult.captures;
          const { nationalIdFront } = json.nameValuePairs.ocrResult.captures;
          // eslint-disable-next-line @typescript-eslint/no-unsafe-argument
          void handleFetchOCRData(nationalIdFront, nationalIdBack);
          setIsLoading(true);
        }
      },
      error => {
        console.error('error===', error);
      },
    );
  };
  const handleFetchOCRData = async (
    front_id_img: string,
    back_id_img: string,
  ) => {
    try {
      const ocrData: OCRObject = {
        document_type: 'egy_nid',
        data: {
          front_img: front_id_img,
          back_img: back_id_img,
          bundle_key: '282edabf6c004dffb72087f5dfaf73c1',
          lang: 'en',
        },
      };
      if (authToken) {
        const response = await fetchOCRScanData(ocrData, authToken);
        console.log('response ==== ', response);
        setIsLoading(false);
        navigation.navigate(Pages.ADDITIONAL_INFORMATION_SCREEN);
      }
    } catch (error) {
      console.error('handlefetchOCRData ====:', error);
      setIsLoading(false);
      navigation.navigate(Pages.ADDITIONAL_INFORMATION_SCREEN);
    }
  };
  const onScanHandle = () => {
    void authenticateAndFetchOCRData();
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
