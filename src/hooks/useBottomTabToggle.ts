import { tabNavigatorStyles } from '@/navigators/TabNavigator';
import { AppParamList, AppScreenProps } from '@/types/navigation';
import { useEffect } from 'react';

const useBottomTabToggle = ({
  navigation,
}: Pick<AppScreenProps<keyof AppParamList>, 'navigation'>) => {
  useEffect(() => {
    const hideTab = navigation.addListener('focus', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: {
          display: 'none',
        },
      });
    });
    return hideTab;
  }, [navigation]);

  useEffect(() => {
    const showTab = navigation.addListener('blur', () => {
      navigation.getParent()?.setOptions({
        tabBarStyle: tabNavigatorStyles.tabBarStyle,
      });
    });
    return showTab;
  }, [navigation]);
};

export default useBottomTabToggle;
