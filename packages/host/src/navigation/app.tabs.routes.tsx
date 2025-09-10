import { MaterialIcons } from '@react-native-vector-icons/material-icons';
import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import { Home } from '../screens/Home';
import { ShoppingStack } from './modules/ShoppingStack';

const { Navigator, Screen } = createBottomTabNavigator();

export function MainTabs() {
  return (
    <Navigator
      screenOptions={{
        headerShown: false,
      }}
    >
      <Screen
        name="Home"
        component={Home}
        options={{
          title: 'Home',
          tabBarIcon: () => (
            <MaterialIcons name="home" size={32} color="#1976d2" />
          ),
        }}
      />

      <Screen
        name="Shopping"
        component={ShoppingStack}
        options={{
          tabBarIcon: () => (
            <MaterialIcons name="shopping-bag" size={32} color="#1976d2" />
          ),
        }}
      />
    </Navigator>
  );
}
