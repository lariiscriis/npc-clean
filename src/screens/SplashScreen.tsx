import { View, Text, StyleSheet, Image } from 'react-native';
import { useEffect, useState } from 'react';
import { theme } from '../styles/theme';

export default function SplashScreen({ navigation }: any) {
  const [imageLoaded, setImageLoaded] = useState(false);

  useEffect(() => {
    if (!imageLoaded) return;

    const timer = setTimeout(() => {
      navigation.replace('Login');
    }, 2000);

    return () => clearTimeout(timer);
  }, [imageLoaded]);

  return (
    <View style={styles.container}>
      <Image
        source={require('../../assets/icon.png')}
        style={styles.logo}
        onLoad={() => setImageLoaded(true)}
      />

      <Text style={styles.text}>
        Carregando mundo...
      </Text>
    </View>
  );
}
const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#000410',
    justifyContent: 'center',
    alignItems: 'center',
  },

    logo: {
    width: 180,
    height: 180,
    resizeMode: 'contain',
    },
  text: {
    marginTop: 10,
    color: theme.colors.neon,
  },
});