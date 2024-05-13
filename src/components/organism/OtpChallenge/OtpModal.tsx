/* eslint-disable react-native/no-inline-styles */
import { useEffect, useState } from 'react';
import {
  Button,
  Keyboard,
  Modal,
  Pressable,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { useDispatch, useSelector } from 'react-redux';
import {
  ChallengesModule,
  CommonModule,
} from '@retail/rise-frontend-state-management';
import { moderateScale } from '@/helpers/dim';
import { OTPInput } from './OtpInputFields';

const OtpModal = (): JSX.Element => {
  const [otpString, setOtpString] = useState('');
  const dispatch = useDispatch();
  const otp: any = useSelector(CommonModule.selectors.getOtpSelector);

  const [isOpen, setOpen] = useState<boolean>(false);

  const disabledSubmit = otpString.length !== 6;

  useEffect(() => {
    otp ? setOpen(true) : setOpen(false);
  }, [otp]);

  const handleSubmit = (): void => {
    if (!disabledSubmit) {
      try {
        otp?.submitChallengeAnswer(otpString);
        setOtpString('');
      } catch (error) {
        console.log('error', error);
        // TODO: handle error
      }
    }
  };

  const handleResendOtp = (): void => {
    const request = {
      key: otp?.encryptionKey,
      uuid: otp?.uuid,
    };
    dispatch(ChallengesModule.actions.resendOtp(request));
  };

  useEffect(() => {
    if (!disabledSubmit) {
      Keyboard.dismiss();
    }
  }, [disabledSubmit]);

  const handleClose = () => {
    otp?.cancelChallenge?.();
    setOpen(false);
  };

  return (
    <Modal visible={isOpen} transparent>
      <View
        style={{
          flex: 1,
          flexDirection: 'column',
          justifyContent: 'center',
          alignItems: 'center',
          backgroundColor: 'rgba(27, 27, 34, 0.7)',
        }}>
        <View
          style={{
            backgroundColor: 'white',
            width: '90%',
            height: moderateScale(414),
            borderRadius: moderateScale(5),
            borderColor: 'rgba(9, 87, 143, 0.1)',
          }}>
          <View
            style={{
              backgroundColor: 'white',
              width: '90%',
              height: moderateScale(300),
              borderRadius: moderateScale(5),
              borderColor: 'rgba(9, 87, 143, 0.1)',
              justifyContent: 'center',
              alignItems: 'center',
              alignSelf: 'center',
            }}>
            <Text style={styles.title}>Ajouter votre code</Text>
            <View style={styles.OtpContainer}>
              <Text style={styles.subtitle}>
                Un code d&apos;activation vous a été envoyé sur votre numéro de
                téléphone.
              </Text>

              <OTPInput otpCodeChanged={setOtpString} length={6} />
              <View style={{ flexDirection: 'column' }}>
                <Text style={styles.resendText}>
                  N&apos;avez-vous pas reçu le code ?
                </Text>
                <Pressable onPress={handleResendOtp}>
                  <Text style={styles.resendLink}>Renvoyer le code</Text>
                </Pressable>
              </View>
            </View>
          </View>
          <View
            style={{
              alignSelf: 'center',
              flexDirection: 'row',
              marginTop: 10,
            }}>
            <Button title={'Annuler'} onPress={handleClose} color={'#09578F'} />
            <Button
              title={'Valider'}
              onPress={handleSubmit}
              color={'#09578F'}
            />
          </View>
        </View>
      </View>
    </Modal>
  );
};

export const styles = StyleSheet.create({
  container: {
    borderRadius: 7,
    alignSelf: 'center',
    flex: 1,
    width: '100%',
    padding: moderateScale(20),
    borderWidth: 0,
    paddingVertical: moderateScale(15),
    backgroundColor: '#fff',
  },
  OtpContainer: {
    borderRadius: 5,
    alignSelf: 'center',
    backgroundColor: '#F8FAFC',
    borderWidth: 1,
    borderColor: 'rgba(9, 87, 143, 0.10)',
    marginHorizontal: moderateScale(15),
    padding: moderateScale(10),
    paddingVertical: moderateScale(30),
    // zIndex: 1
  },
  backdrop: {
    backgroundColor: 'rgba(0, 0, 0, 0.2)',
  },
  title: {
    alignSelf: 'center',
    marginBottom: 30,
    marginTop: moderateScale(40),
    textAlign: 'center',

    fontWeight: '700',
    fontSize: moderateScale(15),
    color: '#12185F',
  },
  subtitle: {
    alignSelf: 'center',
    marginBottom: 10,
    textAlign: 'center',

    fontWeight: '700',
    fontSize: moderateScale(13),
    color: '#12185F',
  },
  resendText: {
    alignSelf: 'center',
    marginBottom: 10,
    textAlign: 'center',

    fontWeight: '500',
    fontSize: moderateScale(13),
    color: 'rgba(17, 23, 94, 1)',
  },
  resendLink: {
    alignSelf: 'center',
    marginBottom: 10,
    textAlign: 'center',

    fontWeight: '500',
    fontSize: moderateScale(13),
    color: '#09578F',
    textDecorationLine: 'underline',
    textDecorationColor: '#09578F',
  },
  errorMessage: {
    alignSelf: 'center',
    marginBottom: 10,
    textAlign: 'center',

    fontWeight: '700',
    fontSize: moderateScale(13),
    color: 'red',
  },
  icon: {
    alignSelf: 'center',
    marginBottom: 28,
  },

  svg: {
    position: 'absolute',
    bottom: moderateScale(-20),
    left: moderateScale(-20),
    opacity: 0.2,
  },
});

export default OtpModal;
