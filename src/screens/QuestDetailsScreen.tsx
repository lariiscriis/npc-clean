import { useEffect, useState } from 'react';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { Ionicons } from '@expo/vector-icons';

import { theme } from '../styles/theme';
import { getCurrentLocation } from '../services/locationService';
import { getDistance } from '../services/distanceService';

export default function QuestDetailsScreen({
  route,
  navigation,
}: any) {
  const { quest } = route.params;
  const insets = useSafeAreaInsets();
  const [location, setLocation] = useState<any>(null);
  const [distance, setDistance] = useState<number>(0);

  useEffect(() => {
    async function load() {
      const loc = await getCurrentLocation();
      setLocation(loc);

      const dist = getDistance(
        loc.latitude,
        loc.longitude,
        quest.latitude,
        quest.longitude
      );

      setDistance(dist);
    }

    load();
  }, []);

  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>

      <View style={styles.topInfo}>
        <Text style={styles.title}>{quest.title}</Text>

        <Text style={styles.description}>
          {quest.description}
        </Text>

        <Text style={styles.distance}>
          📍 {distance.toFixed(2)} km de você
        </Text>
      </View>

      <View style={styles.iconContainer}>
        <Ionicons name="camera" size={220} color="#C6A15B" />
      </View>

      <TouchableOpacity
        style={styles.button}
        onPress={() =>
          navigation.navigate('CameraQuest', { quest })
        }
      >
        <Text style={styles.buttonText}>
          Completar Quest
        </Text>
      </TouchableOpacity>

    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#0B1020',
    padding: 20,
    justifyContent: 'space-between',
  },

  topInfo: {
    marginTop: 10,
  },

  title: {
    color: '#C6A15B',
    fontSize: 26,
    fontWeight: 'bold',
  },

  description: {
    color: '#fff',
    marginTop: 8,
    fontSize: 14,
    opacity: 0.9,
  },

  distance: {
    color: '#7DD3FC',
    marginTop: 8,
    fontSize: 13,
  },

  iconContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',

    // leve glow visual
    opacity: 0.9,
  },

  button: {
    backgroundColor: '#C6A15B',
    padding: 16,
    borderRadius: 14,
    alignItems: 'center',
    marginBottom: 10,
  },

  buttonText: {
    fontWeight: 'bold',
    color: '#0B1020',
  },
});