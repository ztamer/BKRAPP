import React, { useRef } from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import {
  CalculatorFilledIcon,
  CalculatorIcon,
  ChartFilledIcon,
  ChartIcon,
  HomeFilledIcon,
  NavHomeIcon,
  UserFilledIcon,
  UserIcon,
} from '@/components/atoms/Icons';
import { moderateScale } from '@/helpers/dim';
import { useSelector } from 'react-redux';
import { AuthModule } from '@retail/rise-frontend-state-management';
import { navigateAndSimpleReset, navigationRef } from '@/navigators/utils';
import { Pages } from '@/enums/Pages';
import Animated, {
  FadeIn,
  Layout as AnimatedLayout,
} from 'react-native-reanimated';
import { sharedLocalStorage } from '@/localStorage';
import { StorageKeys } from '@/enums/StorageKeys';
import { useTheme } from '@/theme';
import { NavigationContainer } from '@react-navigation/native';

import UnderConstruction from '../screens/UnderConstraction/UnderConstruction';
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
const TAB_ICON_WIDTH = moderateScale(25);
const TAB_ICON_HEIGHT = moderateScale(22.5);
const ACTIVE_TAB_COLOR = '#2D3648';
const INACTIVE_TAB_COLOR = '#2D3648';

function BottomTabNavigator() {
  const isUserAuthenticated = useSelector(
    AuthModule.selectors.getIsLoggedInSelector,
  );
  const { layout, common, navigationTheme } = useTheme();
  const routeName = useRef<string>('');
  const onNavigationContainerReady = (): void => {
    routeName.current = navigationRef?.current?.getCurrentRoute()?.name ?? '';
    sharedLocalStorage.remove(StorageKeys.IS_RESTART);
  };
  const onStateChange = () => {
    const currentRouteName = navigationRef?.current?.getCurrentRoute()?.name;
    routeName.current = currentRouteName ?? '';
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
        case 'My Loans':
          icon = focused ? (
            <ChartFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
          ) : (
            <ChartIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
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
      onStateChange={onStateChange}
      independent>
      <Animated.View
        entering={FadeIn}
        layout={AnimatedLayout.springify()}
        style={[layout.flex_1, common.backgroundPrimary]}>
        <Tab.Navigator
          screenOptions={{
            tabBarStyle: {
              position: 'absolute',
              borderTopLeftRadius: 20,
              borderTopRightRadius: 20,
              backgroundColor: 'white',
              borderColor: '#F8F8F8',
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
            name={'My Loans'}
            component={
              isUserAuthenticated ? LoanStackNavigator : UnderConstruction
            }
            options={tabScreenOptionStyle}
            listeners={({ navigation }) => ({
              tabPress: e => {
                e.preventDefault();
                navigation.reset({
                  index: 0,
                  routes: [{ name: 'My Loans' }],
                });
              },
            })}
          />
          <Tab.Screen
            name={'Profile'}
            component={
              isUserAuthenticated ? ProfileStackNavigator : UnderConstruction
            }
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
    </NavigationContainer>
  );
}

export default BottomTabNavigator;
