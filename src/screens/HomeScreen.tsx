import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { theme } from '../styles/theme';

export default function HomeScreen({
  navigation,
}: any) {
  return (
    <View style={styles.container}>
      <Text style={styles.title}>
        NPC
      </Text>

      <Text style={styles.subtitle}>
        Logged successfully
      </Text>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.replace('Login')
        }
      >
        <Text style={styles.buttonText}>
          Logout
        </Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,

    backgroundColor:
      theme.colors.background,

    justifyContent: 'center',

    alignItems: 'center',
  },

  title: {
    color: theme.colors.gold,

    fontSize: 42,

    fontWeight: 'bold',
  },

  subtitle: {
    color: theme.colors.neon,

    marginTop: 12,

    marginBottom: 24,
  },

  button: {
    backgroundColor:
      theme.colors.gold,

    paddingHorizontal: 24,

    paddingVertical: 12,

    borderRadius: 12,
  },

  buttonText: {
    fontWeight: 'bold',
  },
});