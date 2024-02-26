import { SafeAreaView, ScrollView, View } from 'react-native';
import { useTheme } from '@/theme';
import type { ReactNode } from 'react';
import { BaseHeader, HomeHeader } from '@/components/molecules';
import { useNavigation } from '@react-navigation/native';
import { Pages } from '@/enums/Pages';

interface BusinessProcessWrapperProps {
  children: ReactNode;
  showLanguageButton?: boolean;
  showLogo?: boolean;
  showBackButton?: boolean;
  onSearchPress?: () => void;
}
function BusinessProcessWrapper({
  children,
  showLanguageButton,
  showLogo,
  showBackButton,
  onSearchPress,
}: BusinessProcessWrapperProps) {
  const { layout, common } = useTheme();
  const navigation = useNavigation();
  const routeName =
    navigation.getState().routes[navigation.getState().index].name;
  return (
    <SafeAreaView
      style={[layout.flex_1, common.backgroundWhite, common.borderNone]}>
      {routeName === Pages.HOME_SCREEN && onSearchPress ? (
        <HomeHeader onSearchPress={onSearchPress} />
      ) : (
        <BaseHeader
          showLanguageButton={showLanguageButton}
          showLogo={showLogo}
          showBackButton={showBackButton}
        />
      )}
      <ScrollView style={[layout.fullHeight]}>
        <View style={[layout.itemsCenter]}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
export default BusinessProcessWrapper;
