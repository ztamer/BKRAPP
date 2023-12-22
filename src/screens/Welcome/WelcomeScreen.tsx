import React from 'react';
import { View, Text } from 'react-native';
import SafeScreen from '@/components/template/SafeScreen/SafeScreen';
import BaseButton from '@/components/atoms/BaseButton/BaseButton';
import ImageVariant from '@/components/atoms/ImageVariant/ImageVariant';
import { useNavigation } from '@react-navigation/native';
import { StackNavigationProp } from '@react-navigation/stack';
import { ApplicationStackParamList } from '@/types/navigation';
import useTheme from '@/theme/hooks/useTheme';
import { moderateScale } from '@/helpers/dim';
import { Pages } from '@/enums/Pages';

type WelcomeScreenNavigationProp = StackNavigationProp<
  ApplicationStackParamList,
  Pages.WELCOME_SCREEN
>;

const WelcomeScreen: React.FC = () => {
  const { common, layout, gutters, fonts, images } = useTheme();
  const navigation = useNavigation<WelcomeScreenNavigationProp>();

  const handleButtonPress = () => {
    navigation.navigate(Pages.TIPS_SCREEN);
  };

  return (
    <SafeScreen>
      <View
        style={[
          layout.flex_1,
          layout.fullHeight,
          layout.center,
          gutters.marginHorizontal_10,
        ]}>
        <ImageVariant
          source={images.welcome.illustration}
          style={layout.itemsCenter}
        />
        <Text style={[fonts.size_32, fonts.textDark]}>Welcome to</Text>
        <Text style={[fonts.size_32, fonts.primary]}>
          First Abu Dhabi Bank.
        </Text>
        <Text style={[fonts.gray200, gutters.paddingVertical_16]}>
          Your Best payment reschedule app.
        </Text>
      </View>
      <BaseButton
        onPress={handleButtonPress}
        label={'Get Started'}
        style={[gutters.marginBottom_80, common.roundedBox20]}
        labelStyle={fonts.size_20}
        width={moderateScale(201)}
        height={moderateScale(59)}
      />
    </SafeScreen>
  );
};

export default WelcomeScreen;
