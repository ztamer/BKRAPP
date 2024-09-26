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
import { Navigator } from '@/enums/Pages';
import { moderateScale } from '@/helpers/dim';

import {
  BottomTabNavigationOptions,
  createBottomTabNavigator,
} from '@react-navigation/bottom-tabs';
import { ParamListBase, RouteProp } from '@react-navigation/native';
import {
  LoanStackNavigator,
  MainStackNavigator,
  ProfileStackNavigator,
  SimulatorStackNavigator,
} from './StackNavigator';
import { useTranslation } from 'react-i18next';

const Tab = createBottomTabNavigator();
const TAB_ICON_WIDTH = moderateScale(35);
const TAB_ICON_HEIGHT = moderateScale(30);
const ACTIVE_TAB_COLOR = '#006A73';
const INACTIVE_TAB_COLOR = '#2D3648';

function BottomTabNavigator() {
  const { t } = useTranslation(['common']);

  const tabScreenOptionStyle = ({
    route,
  }: {
    route: RouteProp<ParamListBase, string>;
    navigation: any;
  }): BottomTabNavigationOptions => {
    return {
      tabBarIcon: ({ focused }) => {
        let icon;
        switch (route.name) {
          case Navigator.HOME:
            icon = focused ? (
              <HomeFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
            ) : (
              <NavHomeIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
            );
            break;
          case Navigator.CALCULATOR:
            icon = focused ? (
              <CalculatorFilledIcon
                width={TAB_ICON_WIDTH}
                height={TAB_ICON_HEIGHT}
              />
            ) : (
              <CalculatorIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
            );
            break;
          case Navigator.LOANS:
            icon = focused ? (
              <LoanFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
            ) : (
              <LoanIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
            );
            break;
          case Navigator.PROFILE:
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

      tabBarStyle: {
        position: 'absolute',
        backgroundColor: '#F8FCFC',
        borderColor: '#F8F8F8',
        height: moderateScale(60),
        paddingBottom: 5,
        display: 'flex',
      },
      title: t(route.name, route.name),
    };
  };

  return (
    <Tab.Navigator
      screenOptions={tabScreenOptionStyle}
      initialRouteName={Navigator.HOME}>
      <Tab.Screen name={Navigator.HOME} component={MainStackNavigator} />
      <Tab.Screen
        name={Navigator.CALCULATOR}
        component={SimulatorStackNavigator}
      />
      <Tab.Screen name={Navigator.LOANS} component={LoanStackNavigator} />
      <Tab.Screen name={Navigator.PROFILE} component={ProfileStackNavigator} />
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
