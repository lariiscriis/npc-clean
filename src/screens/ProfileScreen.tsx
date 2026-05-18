import {
  View,
  Text,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';

import { useEffect, useState } from 'react';
import { getDatabase } from '../database/database';
import { useAuth } from '../context/AuthContext';
import { theme } from '../styles/theme';

export default function ProfileScreen({ navigation }: any) {
  const { user } = useAuth();

  const [stats, setStats] = useState({
    total: 0,
    xp: 0,
  });

  useEffect(() => {
    loadStats();
  }, []);

  async function loadStats() {
    const db = getDatabase();

    const result = await db.getAllAsync<{ total: number }>(
      `
      SELECT COUNT(*) as total
      FROM completions
      WHERE user_id = ?
      `,
      [user?.id ?? 0]
    );

    const total = result?.[0]?.total ?? 0;

    setStats({
      total,
      xp: total * 50,
    });
  }

  return (
    <View style={styles.container}>

      {/* CARD PRINCIPAL */}
      <View style={styles.card}>

        <View style={styles.avatar}>
          <Text style={styles.avatarText}>
            {user?.username?.[0]?.toUpperCase() ?? 'N'}
          </Text>
        </View>

        <Text style={styles.name}>
          {user?.username ?? 'Jogador'}
        </Text>

        <Text style={styles.role}>
          Explorador de Quests
        </Text>

        {/* STATS */}
        <View style={styles.stats}>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {stats.total}
            </Text>
            <Text style={styles.statLabel}>
              Quests
            </Text>
          </View>

          <View style={styles.statBox}>
            <Text style={styles.statNumber}>
              {stats.xp}
            </Text>
            <Text style={styles.statLabel}>
              XP
            </Text>
          </View>

        </View>
      </View>

      {/* BOTÃO SAIR */}
      <TouchableOpacity
        style={styles.logout}
        onPress={() => navigation.replace('Login')}
      >
        <Text style={styles.logoutText}>
          Sair da Jornada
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
    justifyContent: 'center',
  },

  card: {
    backgroundColor: '#151B2E',
    borderRadius: 20,
    padding: 20,
    alignItems: 'center',
  },

  avatar: {
    width: 80,
    height: 80,
    borderRadius: 40,
    backgroundColor: '#C6A15B',
    justifyContent: 'center',
    alignItems: 'center',
    marginBottom: 12,
  },

  avatarText: {
    fontSize: 30,
    fontWeight: 'bold',
    color: '#0B1020',
  },

  name: {
    color: '#fff',
    fontSize: 20,
    fontWeight: 'bold',
  },

  role: {
    color: '#7DD3FC',
    marginBottom: 20,
  },

  stats: {
    flexDirection: 'row',
    marginTop: 10,
    gap: 20,
  },

  statBox: {
    alignItems: 'center',
    backgroundColor: '#0F1629',
    padding: 15,
    borderRadius: 12,
    width: 100,
  },

  statNumber: {
    color: '#C6A15B',
    fontSize: 18,
    fontWeight: 'bold',
  },

  statLabel: {
    color: '#aaa',
    fontSize: 12,
  },

  logout: {
    marginTop: 30,
    backgroundColor: '#C6A15B',
    padding: 14,
    borderRadius: 12,
    alignItems: 'center',
  },

  logoutText: {
    fontWeight: 'bold',
    color: '#0B1020',
  },
});