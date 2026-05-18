import { useState } from 'react';

import {
  View,
  Text,
  TextInput,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';

import { theme } from '../styles/theme';

import {
  loginUser,
  registerUser,
} from '../services/authService';

import { useAuth } from '../context/AuthContext';

export default function LoginScreen({
  navigation,
}: any) {
  const [isRegister, setIsRegister] =
    useState(false);

  const [username, setUsername] =
    useState('');

  const [password, setPassword] =
    useState('');

    const { login } = useAuth();
    
async function handleSubmit() {
  try {
    if (isRegister) {
      await registerUser(username, password);

      Alert.alert('Conta criada!');
      setIsRegister(false);
      return;
    }

    const user = await loginUser(username, password);

    if (!user) {
      Alert.alert('Usuário inválido');
      return;
    }

    login({
      id: user.id,
      username: user.username,
    });

    navigation.replace('Tabs');
  } catch (error) {
    console.log(error);
    Alert.alert('Erro');
  }
}
  return (
    <View style={styles.container}>
      <Text style={styles.logo}>
        NPC
      </Text>

      <Text style={styles.subtitle}>
        NPCs espalham pequenas histórias e experiências pelo mundo real.
      </Text>

      <TextInput
        placeholder="Username"
        placeholderTextColor="#888"
        style={styles.input}
        value={username}
        onChangeText={setUsername}
      />

      <TextInput
        placeholder="Password"
        placeholderTextColor="#888"
        style={styles.input}
        secureTextEntry
        value={password}
        onChangeText={setPassword}
      />

      <TouchableOpacity
        style={styles.button}
        onPress={handleSubmit}
      >
        <Text style={styles.buttonText}>
          {isRegister
            ? 'Criar Conta'
            : 'Login'}
        </Text>
      </TouchableOpacity>

      <TouchableOpacity
        onPress={() =>
          setIsRegister(!isRegister)
        }
      >
        <Text style={styles.switchText}>
          {isRegister
            ? 'Já tem uma conta? Faça Login!'
            : 'Não tem uma conta? Cadastre-se!'}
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

    padding: 24,
  },

  logo: {
    color: theme.colors.gold,

    fontSize: 42,

    fontWeight: 'bold',

    textAlign: 'center',

    marginBottom: 8,
  },

  subtitle: {
    color: theme.colors.neon,

    textAlign: 'center',

    marginBottom: 40,
  },

  input: {
    backgroundColor:
      theme.colors.card,

    padding: 16,

    borderRadius: 12,

    color: 'white',

    marginBottom: 16,
  },

  button: {
    backgroundColor:
      theme.colors.gold,

    padding: 16,

    borderRadius: 12,

    alignItems: 'center',

    marginTop: 8,
  },

  buttonText: {
    color: '#000',

    fontWeight: 'bold',
  },

  switchText: {
    color: theme.colors.neon,

    textAlign: 'center',

    marginTop: 24,
  },
});