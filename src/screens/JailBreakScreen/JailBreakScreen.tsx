import { BaseText } from '@/components/atoms';
import { TextVariant } from '@/components/atoms/BaseText/BaseText';
import { useTheme } from '@/theme';
import { View } from 'react-native';
import { useEffect } from 'react';
import LottieSplashScreen from 'react-native-lottie-splash-screen';

const JailBreakScreen = () => {
  const { backgrounds, layout, gutters } = useTheme();

  useEffect(() => {
    LottieSplashScreen.hide();
  }, []);

  

  return (
    <View
      style={[
        layout.flex_1,
        backgrounds.primaryLime,
        layout.justifyCenter,
        layout.itemsCenter,
        gutters.padding_18,
        gutters.rowGap_40,
      ]}>
      <BaseText variant={TextVariant.H1} color={'dark'} textAlign={'center'}>
        Device is Rooted/JailBroken
      </BaseText>
      <BaseText variant={TextVariant.L} color={'gray500'} textAlign={'justify'}>
        For security reasons, this app doesn&apos;t run on rooted android
        devices or jailbroken IOS devices, emulators or in debug mode. It
        won&apos;t allow screenshots nor mocking locations nor running it from
        external storage.
      </BaseText>
      <BaseText variant={TextVariant.L} color={'gray500'} textAlign={'justify'}>
        Please disable developer options, root access, jailbreak, or any other
        security-sensitive settings and restart the app.
      </BaseText>
      <BaseText variant={TextVariant.H2} color={'gray500'} textAlign={'center'}>
        Please use this app as it meant to be used.
      </BaseText>
    </View>
  );
};

export default JailBreakScreen;
