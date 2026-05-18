
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import * as Location from 'expo-location';

import { getDatabase } from '../database/database';
import { theme } from '../styles/theme';

export default function FeedScreen() {
  const [feed, setFeed] = useState<any[]>([]);

  const insets = useSafeAreaInsets();



  useEffect(() => {
    loadFeed();
  }, []);

async function loadFeed() {
  const db = getDatabase();

  const result = await db.getAllAsync(`
    SELECT completions.*, users.username
    FROM completions
    LEFT JOIN users ON users.id = completions.user_id
    ORDER BY completed_at DESC
  `);

  const enriched = await Promise.all(
    result.map(async (item: any) => {
      const location_name = await getAddress(
        item.latitude,
        item.longitude
      );

      return {
        ...item,
        location_name,
      };
    })
  );

  setFeed(enriched);
}
function formatDate(date: string) {
  const d = new Date(date);

  return d.toLocaleDateString('pt-BR', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
  });
}

  async function getAddress(lat: number, lon: number) {
    try {
      const result = await Location.reverseGeocodeAsync({
        latitude: lat,
        longitude: lon,
      });

      if (!result.length) return 'Local desconhecido';

      const place = result[0];

      return `${place.city ?? ''} - ${place.region ?? ''}`;
    } catch {
      return 'Local desconhecido';
    }
  }

function formatTime(date: string) {
  const d = new Date(date);

  return d.toLocaleTimeString('pt-BR', {
    hour: '2-digit',
    minute: '2-digit',
  });
}


  return (
    <View style={[styles.container, { paddingTop: insets.top + 10 }]}>
      <Text style={styles.title}>Feed</Text>

      <FlatList
        data={feed}
        keyExtractor={(item) => String(item.id)}
          renderItem={({ item }) => (
            <View style={styles.post}>

              {/* HEADER DO POST */}
              <View style={styles.header}>
                <View>
                  <Text style={styles.username}>
                    👤 {item.username ?? 'Usuário'}
                  </Text>

                  <Text style={styles.questTitle}>
                  Quest #{item.quest_id}
                  </Text>
                </View>

                <View style={styles.badge}>
                  <Text style={styles.badgeText}>✔ CONCLUÍDO</Text>
                </View>
              </View>

              {/* IMAGEM */}
              <Image
                source={{ uri: item.image_uri }}
                style={styles.image}
              />

              {/* FOOTER */}
              <View style={styles.footer}>
              <Text style={styles.date}>
               {formatDate(item.completed_at)} às {formatTime(item.completed_at)}
              </Text>

                          <Text style={styles.meta}>
                           {item.location_name}
                          </Text>
              </View>

            </View>
          )}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: theme.colors.background,
    padding: 12,

  },

  title: {
    color: theme.colors.gold,
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 10,
  },

  post: {
    backgroundColor: '#151B2E',
    borderRadius: 16,
    marginBottom: 16,
    overflow: 'hidden',

    shadowColor: '#000',
    shadowOpacity: 0.3,
    shadowRadius: 10,
    elevation: 5,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    padding: 12,
    alignItems: 'center',
    borderBottomWidth: 1,
    borderBottomColor: '#222',
  },

  username: {
    color: 'white',
    fontWeight: 'bold',
    fontSize: 14,
  },

  questTitle: {
    color: theme.colors.neon,
    fontSize: 12,
    marginTop: 2,
  },

  badge: {
    backgroundColor: '#1f2937',
    paddingHorizontal: 10,
    paddingVertical: 5,
    borderRadius: 20,
    borderWidth: 1,
    borderColor: theme.colors.gold,
  },

  badgeText: {
    color: theme.colors.gold,
    fontSize: 10,
    fontWeight: 'bold',
  },

  image: {
    width: '100%',
    height: 260,
  },

  footer: {
    padding: 12,
    flexDirection: 'row',
        justifyContent: 'space-between',

  },

    meta: {
    color: '#aaa',
    fontSize: 12,
    marginTop: 2,
  },

  date: {
    color: '#aaa',
    fontSize: 12,
  },
});