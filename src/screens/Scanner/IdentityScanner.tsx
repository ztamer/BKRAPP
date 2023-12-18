import {useEffect, useState } from 'react';
import { OCRObject, AuthResponse } from '../../types/schemas/valify';
import {StyleSheet, View } from 'react-native';
import authenticateUser from '@/services/valify/authentication';
import fetchOCRScanData from '@/services/valify/fetchData';
import { TouchableOpacity } from 'react-native-gesture-handler';
import { useTheme } from '@/theme';
import {
    VALIFY_BASE_URL, BUNDLE_KEY,
} from '../../config/valifyConfig';
import { ImageVariant } from '@/components/atoms';
import { startOCR } from '@valifysolutions/react-native-vidvocr';
import { Platform } from 'react-native';
import { check, request, PERMISSIONS, RESULTS } from 'react-native-permissions';
import { SafeScreen } from '@/components/template';


function IdentityScanner (){
    const {
        gutters,
    } = useTheme();
    const [authToken, setAuthToken] = useState<string | null>(null);
    useEffect(() => {
            requestCameraPermission();
    }, []);
    useEffect(() => {
        if(authToken ){
            launchOCR();
        }
    }, [authToken]);
    const requestCameraPermission = async () => {
        try {
            const cameraPermissionStatus = await check(
                Platform.OS === 'android'
                    ? PERMISSIONS.ANDROID.CAMERA
                    : PERMISSIONS.IOS.CAMERA
            );
            if (cameraPermissionStatus === RESULTS.GRANTED) {
                console.log('Camera permission already granted1');
            } else if (cameraPermissionStatus === RESULTS.DENIED) {
                const requestResult = await request(
                    Platform.OS === 'android'
                        ? PERMISSIONS.ANDROID.CAMERA
                        : PERMISSIONS.IOS.CAMERA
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
    const launchOCR = async() => {
        const params = {
            access_token: authToken,
            base_url: VALIFY_BASE_URL,
            bundle_key: BUNDLE_KEY,
            language: 'en',
            data_validation: true,
            return_data_validation_error: true,
            review_data: true,
            capture_only_mode: false,
            primary_color:'#0000FF',
            headers: {},
            enable_logging: true
        };
        await startOCR(params).then(
            function (value) {
                const s = value.toString();
                const json = JSON.parse(s);
                if(json.nameValuePairs.state === "SUCCESS") {
                    const nationalIdBack = json.nameValuePairs.ocrResult.captures.nationalIdBack;
                    const nationalIdFront = json.nameValuePairs.ocrResult.captures.nationalIdFront;
                    handlefetchOCRData(nationalIdFront, nationalIdBack);
                }
            },
            function (error) {
                console.error('error===', error);
            }
        );
};
    const handlefetchOCRData = async(front_id_img:string, back_id_img:string) => {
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
        if(authToken) {
        const response = await fetchOCRScanData(ocrData, authToken);
            console.log('response ==== ', response)
        }
        } catch (error) {
            console.error('handlefetchOCRData ====:', error);
        }
    }
    const onScanHandle = () => {
        const authenticateAndFetchOCRData = async () => {
            try {
                const authData: AuthResponse = await authenticateUser({
                    username: 'proxym-group._integration_bundle',
                    password:'WDOcmACSHUykR1f2',
                    client_id:"sfeW7L4bClpahRGwFDTFZ9mRMJbd7wnohP0LWFg1",
                    client_secret:"vmxkjIhBTSHvcAeEYxfYiXrRLhael5x1874kCiFfBfXOxFQbDWEDwsymr0PfQczO39jQsdSHklpufxR5xaaHWHa2MCWJ1xV0sJpenNidJK3k27ebJoh2ateGUUAfQFlf",
                    grant_type: 'password'
                });
                setAuthToken(authData?.access_token);
            } catch (error) {
                console.error('Error during authentication and OCR data fetch:', error);
            }
        };
        authenticateAndFetchOCRData();
    };

    return (
        <SafeScreen>
        <View style={styles.container}>
            <TouchableOpacity
                testID="change-theme-button"
                style={gutters.marginBottom_16}
                onPress={() => onScanHandle()}
            >
                <ImageVariant
                    source={require('../../theme/assets/images/scan/EG_ID_card.png')}
                    style={styles.idImage}
                />
            </TouchableOpacity>
        </View>
        </SafeScreen>
    )

};
const styles = StyleSheet.create({
    container: {
        flex: 1,
        justifyContent: 'center',
        alignItems: 'center',
    },
    idImage: {
        width: 266,
        height: 188,
        top: 130,
        borderRadius: 20,
},
});
export default IdentityScanner;
