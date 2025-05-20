import React from 'react';
import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
  ViewStyle,
} from 'react-native';
import { BottomTabBarProps } from '@react-navigation/bottom-tabs';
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
import { useLanguageOrientation } from '@/hooks/useLanguageOrientation';
import { FontFamilyTypeAR, FontFamilyTypeEN } from '@/enums/FontFamily';

const TAB_ICON_WIDTH = moderateScale(25);
const TAB_ICON_HEIGHT = moderateScale(25);
const ACTIVE_TAB_COLOR = '#006A73';
const INACTIVE_TAB_COLOR = '#2D3648';

const getIcon = (routeName: string, focused: boolean) => {
  switch (routeName) {
    case Navigator.HOME:
      return focused ? (
        <HomeFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      ) : (
        <NavHomeIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      );
    case Navigator.CALCULATOR:
      return focused ? (
        <CalculatorFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      ) : (
        <CalculatorIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      );
    case Navigator.LOANS:
      return focused ? (
        <LoanFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      ) : (
        <LoanIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      );
    case Navigator.PROFILE:
      return focused ? (
        <UserFilledIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      ) : (
        <UserIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />
      );
    default:
      return <UserIcon width={TAB_ICON_WIDTH} height={TAB_ICON_HEIGHT} />;
  }
};

const CustomTabBar: React.FC<BottomTabBarProps> = ({
  state,
  descriptors,
  navigation,
}) => {
  const { isRTL } = useLanguageOrientation();

  const { tabBarStyle } = descriptors[state.routes[state.index].key].options;

  // Reverse the tab order visually
  const tabRoutes = [...state.routes];
  tabRoutes.reverse();

  return (
    <View
      style={[
        StyleSheet.flatten(tabBarStyle) as ViewStyle,
        { flexDirection: !isRTL ? 'row-reverse' : 'row' },
      ]}>
      {tabRoutes.map((route, index) => {
        const originalIndex = state.routes.length - 1 - index;
        const { options } = descriptors[route.key];
        const label =
          // eslint-disable-next-line no-nested-ternary
          options.tabBarLabel !== undefined
            ? options.tabBarLabel
            : options.title !== undefined
            ? options.title
            : route.name;
        const isFocused = state.index === originalIndex;
        const tabBarStyles = StyleSheet.flatten(options.tabBarStyle);
        if (tabBarStyles && (tabBarStyles as ViewStyle).display === 'none') {
          return null;
        }
        return (
          <TouchableOpacity
            key={route.key}
            accessibilityRole={'button'}
            accessibilityState={isFocused ? { selected: true } : {}}
            accessibilityLabel={options.tabBarAccessibilityLabel}
            testID={options.tabBarTestID}
            onPress={() => {
              const event = navigation.emit({
                type: 'tabPress',
                target: route.key,
                canPreventDefault: true,
              });
              if (!isFocused && !event.defaultPrevented) {
                navigation.navigate(route.name);
              }
            }}
            onLongPress={() => {
              navigation.emit({
                type: 'tabLongPress',
                target: route.key,
              });
            }}
            style={styles.tabBarItemStyle}>
            <View style={styles.tabBarIconStyle}>
              {getIcon(route.name, isFocused)}
            </View>
            <Text
              style={[
                styles.tabBarLabelStyle,
                {
                  color: isFocused ? ACTIVE_TAB_COLOR : INACTIVE_TAB_COLOR,
                  fontFamily: isRTL
                    ? FontFamilyTypeAR.primary
                    : FontFamilyTypeEN.primary,
                },
              ]}
              numberOfLines={1}>
              {label as string}
            </Text>
          </TouchableOpacity>
        );
      })}
    </View>
  );
};

const styles = StyleSheet.create({
  tabBarStyle: {
    backgroundColor: '#F8FCFC',
    borderColor: '#F8F8F8',
    paddingBottom: 0,
    paddingTop: 8,
    height: moderateScale(60),
    display: 'flex',
  },
  tabBarItemStyle: {
    display: 'flex',
    flexDirection: 'column',
    rowGap: 4,
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tabBarLabelStyle: {
    flex: 0.6,
    fontSize: 12,
  },
  tabBarIconStyle: {
    flex: 0.4,
  },
});

export default CustomTabBar;
