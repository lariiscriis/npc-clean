import { createBottomTabNavigator } from '@react-navigation/bottom-tabs';

import Ionicons from '@expo/vector-icons/Ionicons';

import MapScreen from '../screens/MapScreen';
import FeedScreen from '../screens/FeedScreen';
import JournalScreen from '../screens/JournalScreen';
import ProfileScreen from '../screens/ProfileScreen';

import { theme } from '../styles/theme';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

const Tab = createBottomTabNavigator();

export default function BottomTabs() {
    const insets = useSafeAreaInsets();

  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,

        tabBarStyle: {
          backgroundColor:
            theme.colors.card,

          borderTopWidth: 0,

          height: 70 + insets.bottom,

         paddingBottom: insets.bottom,
        },

        tabBarActiveTintColor:
          theme.colors.gold,

        tabBarInactiveTintColor:
          theme.colors.muted,
      }}
    >
      <Tab.Screen
        name="Mapa"
        component={MapScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="map"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Feed"
        component={FeedScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="globe"
              color={color}
              size={size}
            />
          ),
        }}
      />


      <Tab.Screen
        name="Diário"
        component={JournalScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="book"
              color={color}
              size={size}
            />
          ),
        }}
      />

      <Tab.Screen
        name="Perfil"
        component={ProfileScreen}
        options={{
          tabBarIcon: ({ color, size }) => (
            <Ionicons
              name="person"
              color={color}
              size={size}
            />
          ),
        }}
      />
    </Tab.Navigator>
  );
}