import { useEffect, useState } from 'react';

import {
  View,
  Text,
  StyleSheet,
  Modal,
  TextInput,
  TouchableOpacity,
} from 'react-native';

import MapView, { Marker, MapPressEvent } from 'react-native-maps';

import { theme } from '../styles/theme';

import { getCurrentLocation } from '../services/locationService';

import { createQuest, getQuests } from '../services/questService';

import { useNavigation } from '@react-navigation/native';
import { Ionicons } from '@expo/vector-icons';


export default function MapScreen() {

  const navigation = useNavigation<any>();

  const [location, setLocation] = useState<any>(null);

  const [quests, setQuests] = useState<any[]>([]);

  const [selectedLocation, setSelectedLocation] = useState<any>(null);

  const [modalVisible, setModalVisible] = useState(false);

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');

  useEffect(() => {
    loadLocation();
    loadQuests();
  }, []);

  async function loadLocation() {
    const loc = await getCurrentLocation();
    setLocation(loc);
  }

  async function loadQuests() {
    const data = await getQuests();
    setQuests(data);
  }

  function handleMapPress(event: MapPressEvent) {
    const { latitude, longitude } =
      event.nativeEvent.coordinate;

    setSelectedLocation({
      latitude,
      longitude,
    });

    setModalVisible(true);
  }

  async function handleCreateQuest() {
    await createQuest({
      title,
      description,
      category: 'Exploração',
      difficulty: 'Fácil',
      latitude: selectedLocation.latitude,
      longitude: selectedLocation.longitude,
      created_by: 1,
    });

    setModalVisible(false);
    setTitle('');
    setDescription('');

    loadQuests();
  }

  if (!location) {
    return (
      <View style={styles.loading}>
        <Text style={{ color: 'white' }}>
          Carregando mapa...
        </Text>
      </View>
    );
  }

  return (
    <View style={{ flex: 1 }}>
      <MapView
        style={styles.map}
        initialRegion={{
          latitude: location.latitude,
          longitude: location.longitude,
          latitudeDelta: 0.01,
          longitudeDelta: 0.01,
        }}
        onPress={handleMapPress}
      >
        {/* jogador */}
        <Marker
          coordinate={location}
          title="Você"
          pinColor="blue"
        />

        {/* quests */}
        {quests.map((quest) => (
          <Marker
            key={quest.id}
            coordinate={{
              latitude: quest.latitude,
              longitude: quest.longitude,
            }}
            title={quest.title}
            description={quest.description}
            pinColor="gold"
            onPress={() =>
              navigation.navigate('QuestDetails' as never, {
                quest,
              })
            }
          />
        ))}
      </MapView>

<Modal visible={modalVisible} transparent animationType="fade">
  <View style={styles.modalOverlay}>
    <View style={styles.modalBox}>

      {/* ÍCONE */}
      <View style={styles.iconContainer}>
        <Ionicons name="flag" size={40} color="#C6A15B" />
      </View>

      {/* TÍTULO */}
      <Text style={styles.modalTitle}>
        Criar Nova Quest
      </Text>

      <Text style={styles.modalSubtitle}>
        Deixe uma missão no mundo para outros jogadores encontrarem
      </Text>

      {/* INPUTS */}
      <TextInput
        placeholder="Título da quest"
        placeholderTextColor="#888"
        value={title}
        onChangeText={setTitle}
        style={styles.input}
      />

      <TextInput
        placeholder="Descrição da quest"
        placeholderTextColor="#888"
        value={description}
        onChangeText={setDescription}
        style={[styles.input, { height: 80 }]}
        multiline
      />

      {/* BOTÃO PRINCIPAL */}
      <TouchableOpacity
        style={styles.button}
        onPress={handleCreateQuest}
      >
        <Ionicons name="checkmark" size={18} color="#0B1020" />
        <Text style={styles.buttonText}>Criar Quest</Text>
      </TouchableOpacity>

      {/* CANCELAR */}
      <TouchableOpacity
        onPress={() => setModalVisible(false)}
        style={styles.cancelButton}
      >
        <Text style={styles.cancelText}>Cancelar</Text>
      </TouchableOpacity>

    </View>
  </View>
</Modal>
    </View>
  );
}

const styles = StyleSheet.create({
  map: {
    flex: 1,
  },

  loading: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: theme.colors.background,
  },
modalOverlay: {
  flex: 1,
  backgroundColor: 'rgba(0,0,0,0.6)',
  justifyContent: 'center',
  padding: 20,
},

modalBox: {
  backgroundColor: '#151B2E',
  borderRadius: 20,
  padding: 20,
  borderWidth: 1,
  borderColor: '#222',
},

iconContainer: {
  alignItems: 'center',
  marginBottom: 10,
},

modalTitle: {
  color: '#C6A15B',
  fontSize: 20,
  fontWeight: 'bold',
  textAlign: 'center',
},

modalSubtitle: {
  color: '#aaa',
  fontSize: 12,
  textAlign: 'center',
  marginBottom: 20,
  marginTop: 5,
},

input: {
  backgroundColor: '#0F1629',
  marginBottom: 12,
  padding: 12,
  borderRadius: 12,
  color: 'white',
  borderWidth: 1,
  borderColor: '#222',
},

button: {
  backgroundColor: '#C6A15B',
  padding: 14,
  borderRadius: 14,
  alignItems: 'center',
  flexDirection: 'row',
  justifyContent: 'center',
  gap: 8,
  marginTop: 10,
},

buttonText: {
  fontWeight: 'bold',
  color: '#0B1020',
},

cancelButton: {
  marginTop: 12,
  alignItems: 'center',
},

cancelText: {
  color: '#7DD3FC',
  fontSize: 13,
},
});