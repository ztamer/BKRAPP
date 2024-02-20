import React from 'react';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';
import { ChartIcon, HomeIcon, PersonIcon } from '@/components/atoms/Icons';
import { rgba } from 'polished';
import { moderateScale } from '@/helpers/dim';
import { UnderConstruction } from '@/screens';
import { MainStackNavigator, SimulatorStackNavigator } from './StackNavigator';

interface Route {
  name: string;
}

interface IconProps {
  focused: boolean;
}

const Tab = createBottomTabNavigator();
const TAB_ICON_WIDTH = moderateScale(24);
const TAB_ICON_HEIGHT = moderateScale(22);
const ACTIVE_TAB_COLOR = '#0D4261';
const INACTIVE_TAB_COLOR = rgba('#0D4261', 0.5);
const tabScreenOptionStyle = ({ route }: { route: Route }) => ({
  tabBarIcon: ({ focused }: IconProps) => {
    switch (route.name) {
      case 'Home':
        return (
          <HomeIcon
            width={TAB_ICON_WIDTH}
            height={TAB_ICON_HEIGHT}
            fill={focused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR}
          />
        );
      case 'Calculator':
        return (
          <ChartIcon
            width={TAB_ICON_WIDTH}
            height={TAB_ICON_HEIGHT}
            fill={focused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR}
          />
        );
      case 'My Loans':
        return (
          <ChartIcon
            width={TAB_ICON_WIDTH}
            height={TAB_ICON_HEIGHT}
            fill={focused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR}
          />
        );
      case 'Profile':
        return (
          <PersonIcon
            width={TAB_ICON_WIDTH}
            height={TAB_ICON_HEIGHT}
            fill={focused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR}
          />
        );
      default:
        return (
          <PersonIcon
            width={TAB_ICON_WIDTH}
            height={TAB_ICON_HEIGHT}
            fill={focused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR}
          />
        );
    }
  },
  tabBarActiveTintColor: ACTIVE_TAB_COLOR,
  tabBarInactiveTintColor: INACTIVE_TAB_COLOR,
  headerShown: false,
});
function BottomTabNavigator() {
  return (
    <Tab.Navigator
      screenOptions={{
        tabBarStyle: {
          position: 'absolute',
          borderTopLeftRadius: 20,
          borderTopRightRadius: 20,
          backgroundColor: 'white',
          borderColor: 'white',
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
        component={UnderConstruction}
        options={tabScreenOptionStyle}
      />
      <Tab.Screen
        name={'Profile'}
        component={UnderConstruction}
        options={tabScreenOptionStyle}
      />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
