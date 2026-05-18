import 'react-native-gesture-handler';

import { useEffect, useState } from 'react';
import { View, Text } from 'react-native';

import AppNavigator from './src/navigation/AppNavigator';
import { initializeDatabase } from './src/database/database';
import {
  SafeAreaProvider,
} from 'react-native-safe-area-context';
import { AuthProvider } from './src/context/AuthContext';

export default function App() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    async function setup() {
      try {
        await initializeDatabase();

        setReady(true);
      } catch (error) {
        console.log(error);
      }
    }

    setup();
  }, []);

  if (!ready) {
    return (
      <View
        style={{
          flex: 1,
          justifyContent: 'center',
          alignItems: 'center',
        }}
      >
        <Text>Loading NPC...</Text>
      </View>
    );
  }

return (
  <AuthProvider>
    <SafeAreaProvider>
      <AppNavigator />
    </SafeAreaProvider>
  </AuthProvider>
);
}