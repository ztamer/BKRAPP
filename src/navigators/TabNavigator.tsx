import {
  CalculatorFilledIcon,
  CalculatorIcon,
  HomeFilledIcon,
  LoanFilledIcon,
  LoanIcon,
  NavHomeIcon,
  UserFilledIcon,
  UserIcon,
} from '@/components/atoms/Icons';
import { Pages } from '@/enums/Pages';
import { StorageKeys } from '@/enums/StorageKeys';
import { moderateScale } from '@/helpers/dim';
import { sharedLocalStorage } from '@/localStorage';
import { navigateAndSimpleReset, navigationRef } from '@/navigators/utils';
import { useTheme } from '@/theme';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { NavigationContainer, NavigationState } from '@react-navigation/native';
import React, { useRef, useState } from 'react';
import Animated, {
  Layout as AnimatedLayout,
  FadeIn,
} from 'react-native-reanimated';

import { SafeAreaView } from 'react-native-safe-area-context';
import {
  LoanStackNavigator,
  MainStackNavigator,
  ProfileStackNavigator,
  SimulatorStackNavigator,
} from './StackNavigator';

interface Route {
  name: string;
}

interface IconProps {
  focused: boolean;
}
const Tab = createBottomTabNavigator();
const TAB_ICON_WIDTH = moderateScale(35);
const TAB_ICON_HEIGHT = moderateScale(30);
const ACTIVE_TAB_COLOR = '#006A73';
const INACTIVE_TAB_COLOR = '#2D3648';

const screensHiddenTabs = [
  Pages.MAKE_PAYMENT,
  Pages.SELECT_PAYMENT_CARD,
] as string[];

function BottomTabNavigator() {
  const [currentRoute, setCurrentRoute] = useState<string | null>(null);
  const { layout, navigationTheme, backgrounds } = useTheme();
  const routeName = useRef<string>('');
  const onNavigationContainerReady = (): void => {
    routeName.current = navigationRef?.current?.getCurrentRoute()?.name ?? '';
    sharedLocalStorage.remove(StorageKeys.IS_RESTART);
  };

  const getActiveRouteName = (
    state: NavigationState | undefined,
  ): string | undefined => {
    if (!state) return undefined;
    const route = state.routes[state?.index || 0];

    if (route.state) {
      //@ts-ignore
      return getActiveRouteName(route.state);
    }

    return route.name;
  };

  const onStateChange = (state: NavigationState) => {
    if (!state) return;
    const currentRouteName = getActiveRouteName(state);
    if (currentRouteName !== undefined) {
      setCurrentRoute(currentRouteName);
    }
  };
  const tabScreenOptionStyle = ({ route }: { route: Route }) => ({
    tabBarIcon: ({ focused }: IconProps) => {
      let icon;
      switch (route.name) {
        case 'Home':
          icon = focused ? (
            <HomeFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          ) : (
            <NavHomeIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          );
          break;
        case 'Calculator':
          icon = focused ? (
            <CalculatorFilledIcon
              width={TAB_ICON_WIDTH}
              height={TAB_ICON_HEIGHT}
            />
          ) : (
            <CalculatorIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          );
          break;
        case 'Loans':
          icon = focused ? (
            <LoanFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          ) : (
            <LoanIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          );
          break;
        case 'Profile':
          icon = focused ? (
            <UserFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          ) : (
            <UserIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          );
          break;
        default:
          icon = <UserIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />;
          break;
      }
      return icon;
    },
    tabBarActiveTintColor: ACTIVE_TAB_COLOR,
    tabBarInactiveTintColor: INACTIVE_TAB_COLOR,
    headerShown: false,
  });

  return (
    <NavigationContainer
      theme={navigationTheme}
      ref={navigationRef}
      onUnhandledAction={() => navigateAndSimpleReset(Pages.HOME_SCREEN)}
      onReady={onNavigationContainerReady}
      onStateChange={state => {
        //@ts-ignore
        onStateChange(state);
      }}
      independent>
      <SafeAreaView>
        <Animated.View
          entering={FadeIn}
          layout={AnimatedLayout.springify()}
          style={[layout.fullHeight, backgrounds.base]}>
          <Tab.Navigator
            screenOptions={{
              tabBarStyle: {
                position: 'absolute',
                backgroundColor: '#F8FCFC',
                borderColor: '#F8F8F8',
                height: 60,
                paddingBottom: 5,
                display:
                  currentRoute && screensHiddenTabs.includes(currentRoute)
                    ? 'none'
                    : 'flex',
              },
            }}
            initialRouteName={Pages.HOME_SCREEN}>
            <Tab.Screen
              name={'Home'}
              component={MainStackNavigator}
              options={tabScreenOptionStyle}
              listeners={({ navigation }) => ({
                tabPress: e => {
                  e.preventDefault();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Home' }],
                  });
                },
              })}
            />
            <Tab.Screen
              name={'Calculator'}
              component={SimulatorStackNavigator}
              options={tabScreenOptionStyle}
              listeners={({ navigation }) => ({
                tabPress: e => {
                  e.preventDefault();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Calculator' }],
                  });
                },
              })}
            />
            <Tab.Screen
              name={'Loans'}
              component={LoanStackNavigator}
              options={tabScreenOptionStyle}
              listeners={({ navigation }) => ({
                tabPress: e => {
                  e.preventDefault();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Loans' }],
                  });
                },
              })}
            />
            <Tab.Screen
              name={'Profile'}
              component={ProfileStackNavigator}
              options={tabScreenOptionStyle}
              listeners={({ navigation }) => ({
                tabPress: e => {
                  e.preventDefault();
                  navigation.reset({
                    index: 0,
                    routes: [{ name: 'Profile' }],
                  });
                },
              })}
            />
          </Tab.Navigator>
        </Animated.View>
      </SafeAreaView>
    </NavigationContainer>
  );
}

export default BottomTabNavigator;
