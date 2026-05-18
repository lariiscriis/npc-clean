import { NavigationContainer } from '@react-navigation/native';

import { createNativeStackNavigator } from '@react-navigation/native-stack';

import LoginScreen from '../screens/LoginScreen';

import BottomTabs from './BottomTabs';
import QuestDetailsScreen from '../screens/QuestDetailsScreen';
import CameraQuestScreen from '../screens/cameraQuestScreen';
import SplashScreen from '../screens/SplashScreen';
const Stack = createNativeStackNavigator();

export default function AppNavigator() {
  return (
    <NavigationContainer>
      <Stack.Navigator
        initialRouteName="Splash"
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="Login"
          component={LoginScreen}
        />

        <Stack.Screen
          name="Tabs"
          component={BottomTabs}
        />

        <Stack.Screen
        name="QuestDetails"
        component={QuestDetailsScreen}
      />

      <Stack.Screen
        name="CameraQuest"
        component={CameraQuestScreen}
      />

      <Stack.Screen
  name="Splash"
  component={SplashScreen}
/>
      </Stack.Navigator>
    </NavigationContainer>
  );
}