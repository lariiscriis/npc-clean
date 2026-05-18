import { useEffect, useState } from 'react';
import { View, Text, FlatList, Image, StyleSheet } from 'react-native';
import { getDatabase } from '../database/database';
import { useAuth } from '../context/AuthContext';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import * as Location from 'expo-location';
import { theme } from '../styles/theme';

export default function JournalScreen() {
  const { user } = useAuth();
  const [items, setItems] = useState<any[]>([]);
  const insets = useSafeAreaInsets();

  useEffect(() => {
    load();
  }, []);

  async function load() {
    if (!user?.id) return;

    const db = getDatabase();

    const result = await db.getAllAsync(
      `
      SELECT 
        completions.*,
        quests.title as quest_title,
        quests.description as quest_description
      FROM completions
      JOIN quests ON quests.id = completions.quest_id
      WHERE completions.user_id = ?
      ORDER BY completions.completed_at DESC
      `,
      [user.id]
    );

    // adiciona endereço formatado
    const enriched = await Promise.all(
      result.map(async (item: any) => {
        const address = await getAddress(
          item.latitude,
          item.longitude
        );

        return {
          ...item,
          location_name: address,
        };
      })
    );

    setItems(enriched);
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

  function formatDate(date: string) {
    const d = new Date(date);

    return d.toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  }

  function formatTime(date: string) {
    const d = new Date(date);

    return d.toLocaleTimeString('pt-BR', {
      hour: '2-digit',
      minute: '2-digit',
    });
  }

  return (
    <View style={[
      styles.container,
      { paddingTop: insets.top + 10 }
    ]}>
      <Text style={styles.title}>Histórico de Quests</Text>

      <FlatList
        data={items}
        keyExtractor={(item) => String(item.id)}
        renderItem={({ item }) => (
          <View style={styles.card}>

            {/* HEADER */}
            <View style={styles.header}>
              <Text style={styles.questTitle}>
                {item.quest_title}
              </Text>

              <View style={styles.badge}>
                <Text style={styles.badgeText}>
                  ✔ CONCLUÍDO
                </Text>
              </View>
            </View>

            {/* FOTO */}
            <Image
              source={{ uri: item.image_uri }}
              style={styles.image}
            />

            {/* DESCRIÇÃO */}
            <Text style={styles.desc}>
              {item.quest_description}
            </Text>

              <View style={styles.footer}>

           <Text style={styles.meta}>
              📍 {item.location_name}
            </Text>
            <Text style={styles.meta}>
              {formatDate(item.completed_at)} às {formatTime(item.completed_at)}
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
    backgroundColor: '#0B1020',
    paddingHorizontal: 12,
  },

  title: {
    color: '#C6A15B',
    fontSize: 22,
    fontWeight: 'bold',
    marginBottom: 12,
  },

  card: {
    backgroundColor: '#151B2E',
    marginBottom: 14,
    borderRadius: 16,
    padding: 12,
  },

  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 10,
  },

  questTitle: {
    color: '#C6A15B',
    fontSize: 16,
    fontWeight: 'bold',
    flex: 1,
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
    height: 220,
    borderRadius: 12,
    marginBottom: 10,
  },

  desc: {
    color: 'white',
    marginBottom: 6,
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
});