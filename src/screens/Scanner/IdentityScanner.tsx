import { useEffect, useState } from 'react';
import { ActivityIndicator, Platform, View } from 'react-native';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import { useTheme } from '@/theme';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { check, PERMISSIONS, request, RESULTS } from 'react-native-permissions';
import { SafeScreen } from '@/components/template';
import { OCR_LUNCHING_PARAMS } from '@/config/valifyConfig';
import { moderateScale } from '@/helpers/dim';
import { useTranslation } from 'react-i18next';
import { Pages } from '@/enums/Pages';
import { ApplicationScreenProps } from '@/types/navigation';
import {
  errorGetScanDataAction,
  successGetScanDataAction,
} from '@/store/localStore/userIdentityStore/action';
import { useDispatch, useSelector } from 'react-redux';
import { getValifyTokenSelector } from '@/store/localStore/userIdentityStore/selectors';
import { APIS } from '@/config/endPoints';
import { UserIdentityModule } from '@/store/localStore';
import { BaseText } from '@/components/atoms';
import { TextVariant, TextWeight } from '@/components/atoms/BaseText/BaseText';
import { LightIcon } from '@/components/atoms/Icons';
import { Stepper } from '@/components/molecules';
import { StepsProp } from '@/components/molecules/Stepper';

function IdentityScanner({
  navigation,
}: ApplicationScreenProps<Pages.SCANNER_SCREEN>) {
  const { gutters, layout, colors, borders } = useTheme();
  const [authToken, setAuthToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const { t } = useTranslation(['scanner']);
  const token = useSelector(getValifyTokenSelector);
  const dispatch = useDispatch();

  useEffect(() => {
    void requestCameraPermission();
    if (token) {
      setAuthToken(token as string);
    } else {
      dispatch(UserIdentityModule.actions.getValifyTokenAction());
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
        dispatch(UserIdentityModule.actions.getValifyTokenAction());
        await launchOCR();
        break;
      case 7001:
        console.error('NO INTERNET ', errorMessage);
        setTimeout(() => {
          dispatch(UserIdentityModule.actions.getValifyTokenAction());
        }, 2000);
        break;
      case 7004:
        console.error('errorMessage ', errorMessage);
        break;
      case 7005:
        console.error('errorMessage ', errorMessage);
        dispatch(UserIdentityModule.actions.getValifyTokenAction());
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
          navigation.navigate(Pages.USER_INFORMATION_SCREEN);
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
      navigation.navigate(Pages.USER_INFORMATION_SCREEN);
    } else if (authToken) {
      void launchOCR();
    }
  };
  const steps: StepsProp = [
    { label: 'National ID', status: 'current' },
    { label: 'Personal info', status: 'future' },
    { label: 'Children details', status: 'future' },
  ];
  return (
    <SafeScreen title={'Loan request'} displayBackIcon>
      {isLoading ? (
        <View style={[layout.flex_1, layout.justifyCenter]}>
          <ActivityIndicator size={'large'} />
        </View>
      ) : (
        <>
          <Stepper steps={steps} />
          <View style={[gutters.marginVertical_20, gutters.rowGap_18]}>
            <BaseText
              variant={TextVariant.H2}
              color={'primary'}
              weight={TextWeight.Bold}
              textAlign={'left'}>
              {t('scanner:subtitle')}
            </BaseText>
            <View
              style={[
                layout.row,
                layout.justifyStart,
                gutters.columnGap_20,
                borders.rounded_4,
                gutters.paddingVertical_12,
                { backgroundColor: colors.warning },
              ]}>
              <LightIcon style={gutters.marginHorizontal_12} />
              <BaseText variant={TextVariant.M}>
                Make sure you re in a well lit place
              </BaseText>
            </View>
            <BaseButton
              style={[borders.rounded_24, gutters.marginHorizontal_20]}
              onPress={onScanHandle}
              label={t('scanner:subtitle')}
              width={moderateScale(320)}
              height={moderateScale(55)}
            />
          </View>
        </>
      )}
    </SafeScreen>
  );
}
export default IdentityScanner;
