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
import { useTranslation } from 'react-i18next';
import {
  LoanStackNavigator,
  MainStackNavigator,
  PaymentStackNavigator,
  ProfileStackNavigator,
  SimulatorStackNavigator,
} from './StackNavigator';

import { isIOS } from '@/helpers/utils';
import useTheme from '@/theme/hooks/useTheme';
import { StyleSheet } from 'react-native';
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';

const Tab = createBottomTabNavigator();
const TAB_ICON_WIDTH = moderateScale(25);
const TAB_ICON_HEIGHT = moderateScale(25);
const ACTIVE_TAB_COLOR = '#006A73';
const INACTIVE_TAB_COLOR = '#2D3648';

function BottomTabNavigator() {
  const { t } = useTranslation(['common']);
  const { isRTL } = useLanguageOrientation();

  const tabScreenOptionStyle = ({
    route,
  }: {
    route: RouteProp<ParamListBase, string>;
    navigation: any;
  }): BottomTabNavigationOptions => {
    return {
      tabBarIcon: ({ focused }) => {
        let Icon;
        switch (route.name) {
          case Navigator.HOME:
            Icon = focused ? HomeFilledIcon : NavHomeIcon;
            break;
          case Navigator.CALCULATOR:
            Icon = focused ? CalculatorFilledIcon : CalculatorIcon;
            break;
          case Navigator.LOANS:
            Icon = focused ? LoanFilledIcon : LoanIcon;
            break;
          case Navigator.PROFILE:
            Icon = focused ? UserFilledIcon : UserIcon;
            break;
          default:
            Icon = UserIcon;
            break;
        }
        return <Icon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />;
      },
      tabBarActiveTintColor: ACTIVE_TAB_COLOR,
      tabBarInactiveTintColor: INACTIVE_TAB_COLOR,
      headerShown: false,

      tabBarStyle: {
        ...tabNavigatorStyles.tabBarStyle,
      },
      tabBarItemStyle: {
        display: 'flex',
        flexDirection: 'column',
        rowGap: 4,
        flex: 1,
      },
      tabBarLabelStyle: {
        flex: 0.6,
        fontFamily: isRTL ? FontFamilyTypeAR.primary : FontFamilyTypeEN.primary,
      },

      tabBarIconStyle: {
        flex: 0.4,
      },
      title: t(route.name, route.name),
    };
  };
  const { variant } = useTheme();
  return (
    <Tab.Navigator
      key={variant}
      screenOptions={tabScreenOptionStyle}
      initialRouteName={Navigator.HOME}>
      {isRTL ? (
        <>
          <Tab.Screen
            name={Navigator.PAYMENT}
            component={PaymentStackNavigator}
            options={{
              tabBarStyle: { display: 'none' },
              tabBarItemStyle: { display: 'none' },
            }}
          />
          <Tab.Screen
            name={Navigator.PROFILE}
            component={ProfileStackNavigator}
            options={{ unmountOnBlur: true }}
            listeners={({ navigation }) => ({
              blur: () =>
                navigation.setParams({ screen: undefined, params: undefined }),
            })}
          />
          <Tab.Screen name={Navigator.LOANS} component={LoanStackNavigator} />
          <Tab.Screen
            name={Navigator.CALCULATOR}
            component={SimulatorStackNavigator}
          />
          <Tab.Screen name={Navigator.HOME} component={MainStackNavigator} />
        </>
      ) : (
        <>
          <Tab.Screen name={Navigator.HOME} component={MainStackNavigator} />
          <Tab.Screen
            name={Navigator.CALCULATOR}
            component={SimulatorStackNavigator}
          />
          <Tab.Screen name={Navigator.LOANS} component={LoanStackNavigator} />
          <Tab.Screen
            name={Navigator.PROFILE}
            component={ProfileStackNavigator}
            options={{ unmountOnBlur: true }}
            listeners={({ navigation }) => ({
              blur: () =>
                navigation.setParams({ screen: undefined, params: undefined }),
            })}
          />
          <Tab.Screen
            name={Navigator.PAYMENT}
            component={PaymentStackNavigator}
            options={{
              tabBarStyle: { display: 'none' },
              tabBarItemStyle: { display: 'none' },
            }}
          />
        </>
      )}
    </Tab.Navigator>
  );
}

export default BottomTabNavigator;
export const tabNavigatorStyles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: '#F8FCFC',
    borderColor: '#F8F8F8',
    paddingBottom: 0,
    paddingTop: 8,
    height: isIOS ? 75 : 50,
    display: 'flex',
  },
});
