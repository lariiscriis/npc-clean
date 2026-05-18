import { useState, useRef } from 'react';

import {
  View,
  TouchableOpacity,
  Text,
  StyleSheet,
} from 'react-native';

import {
  CameraView,
  useCameraPermissions,
  CameraType,
} from 'expo-camera';

import { theme } from '../styles/theme';
import * as Location from 'expo-location';
import { getDatabase } from '../database/database';
import { addQuestToCalendar } from '../services/calendarioService';
import { Ionicons } from '@expo/vector-icons';
import { useEffect } from 'react';
import { useAuth } from '../context/AuthContext';


export default function CameraQuestScreen({
  route,
  navigation,
}: any) {
  const { quest } = route.params;
  const [location, setLocation] = useState<any>(null);
  const [permission, requestPermission] =
    useCameraPermissions();

const facing: CameraType = 'back';

const cameraRef = useRef<CameraView>(null);

const { user } = useAuth();

const [loadingLocation, setLoadingLocation] = useState(true);

useEffect(() => {
  async function loadLocation() {
    setLoadingLocation(true);

    const { status } =
      await Location.requestForegroundPermissionsAsync();

    if (status !== 'granted') {
      setLoadingLocation(false);
      return;
    }

    const loc =
      await Location.getCurrentPositionAsync({});

    setLocation({
      latitude: loc.coords.latitude,
      longitude: loc.coords.longitude,
    });

    setLoadingLocation(false);
  }

  loadLocation();
}, []);
  

async function handleCapture() {
  try {
    if (!cameraRef.current) return;

    if (!location) {
      console.log("Sem localização ainda");
      return;
    }

    const photo = await cameraRef.current.takePictureAsync();

    const db = getDatabase();

    const calendarEventId = await addQuestToCalendar(quest, location);

  await db.runAsync(
    `
    INSERT INTO completions
    (user_id, quest_id, image_uri, latitude, longitude, completed_at, calendar_event_id)
    VALUES (?, ?, ?, ?, ?, ?, ?)
    `,
    [
      user?.id ?? 0, 
      quest.id,
      photo.uri,
      location.latitude,
      location.longitude,
      new Date().toISOString(),
      calendarEventId ?? null,
    ]
  );

    navigation.popToTop();
  } catch (e) {
    console.log("ERRO CAMERA:", e);
  }
}

  if (!permission?.granted) {
    return (
      <View style={styles.center}>
        <Text style={{ color: 'white' }}>
          Permitir câmera
        </Text>

        <TouchableOpacity
          onPress={requestPermission}
        >
          <Text style={{ color: 'gold' }}>
            Ativar
          </Text>
        </TouchableOpacity>
      </View>
    );
  }

return (
  <View style={{ flex: 1 }}>
    
    <CameraView
      ref={cameraRef}
      style={{ flex: 1 }}
      facing={facing}
    >
      <View style={styles.overlay}>
        
    <TouchableOpacity
      disabled={loadingLocation}
      onPress={handleCapture}
      style={[
        styles.button,
        loadingLocation && { opacity: 0.4 }
      ]}
    >
      <Ionicons name="camera" size={22} color="#0B1020" />

      <Text style={styles.buttonText}>
        Capturar Quest
      </Text>
    </TouchableOpacity>

      </View>
    </CameraView>

  {loadingLocation && (
    <View style={styles.loadingOverlay}>
      <Ionicons name="radio" size={70} color="#C6A15B" />

      <Text style={styles.loadingText}>
        Buscando coordenadas...
      </Text>
    </View>
  )}

  </View>
);
}

const styles = StyleSheet.create({
  overlay: {
    position: 'absolute',
    bottom: 50,
    width: '100%',
    alignItems: 'center',
  },

  text: {
    color: 'white',
  },

  center: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: '#000',
  },


  loadingOverlay: {
  ...StyleSheet.absoluteFillObject,
  backgroundColor: 'rgba(0,0,0,0.6)',
  justifyContent: 'center',
  alignItems: 'center',
},

gpsIcon: {
  fontSize: 60,
  marginBottom: 10,
},

loadingText: {
  color: 'white',
  fontSize: 16,
  opacity: 0.8,
},

button: {
  flexDirection: 'row',
  alignItems: 'center',
  gap: 8,

  backgroundColor: '#C6A15B',
  paddingVertical: 14,
  paddingHorizontal: 20,
  borderRadius: 999,

  shadowColor: '#C6A15B',
  shadowOpacity: 0.5,
  shadowRadius: 10,
  elevation: 8,
},
buttonText: {
  color: '#0B1020',
  fontWeight: 'bold',
  fontSize: 14,
},
});