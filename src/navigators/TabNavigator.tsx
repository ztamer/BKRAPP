import React from 'react';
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
import {
  LoanStackNavigator,
  MainStackNavigator,
  ProfileStackNavigator,
  SimulatorStackNavigator,
} from './StackNavigator';
import UnderConstruction from '../screens/UnderConstraction/UnderConstruction';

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
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          position: 'absolute',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          backgroundColor: 'white',
          borderColor: '#F8F8F8',
        },
      }}>
      <Tab.Screen
        name={'Home'}
        component={MainStackNavigator}
        options={tabScreenOptionStyle}
      />
      <Tab.Screen
        name={'Calculator'}
        component={SimulatorStackNavigator}
        options={tabScreenOptionStyle}
      />
      <Tab.Screen
        name={'My Loans'}
        component={isUserAuthenticated ? LoanStackNavigator : UnderConstruction}
        options={tabScreenOptionStyle}
      />
      <Tab.Screen
        name={'Profile'}
        component={
          isUserAuthenticated ? ProfileStackNavigator : UnderConstruction
        }
        options={tabScreenOptionStyle}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
