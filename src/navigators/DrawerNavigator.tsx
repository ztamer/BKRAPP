import React from 'react';

import { createDrawerNavigator } from '@react-navigation/drawer';

import { OnboardingStackNavigator } from '@/navigators/StackNavigator';
import TabNavigator from './TabNavigator';

const Drawer = createDrawerNavigator();

function DrawerNavigator() {
  return (
    <Drawer.Navigator>
      <Drawer.Screen
        name={'Main'}
        component={TabNavigator}
        options={{ headerShown: false }}
      />
      <Drawer.Screen
        name={'Onboarding'}
        component={OnboardingStackNavigator}
        options={{ headerShown: false }}
      />
    </Drawer.Navigator>
  );
}

export default DrawerNavigator;
