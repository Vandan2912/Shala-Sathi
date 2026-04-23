import React, { useEffect } from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { auth } from '../services/firebase';
import { Colors, FontSize, Spacing } from '../theme/colors';

const SplashScreen = ({ navigation }: any) => {
  useEffect(() => {
    const timer = setTimeout(() => {
      try {
        if (auth?.currentUser) {
          navigation.replace('Home');
        } else {
          navigation.replace('Login');
        }
      } catch {
        navigation.replace('Login');
      }
    }, 2000);
    return () => clearTimeout(timer);
  }, [navigation]);

  return (
    <View style={styles.container}>
      <StatusBar style="light" backgroundColor={Colors.primary} />
      <Text style={styles.logo}>📚</Text>
      <Text style={styles.appName}>શાળા સાથી</Text>
      <Text style={styles.tagline}>Shala Sathi</Text>
      <Text style={styles.sub}>વિદ્યાર્થીઓ માટે શ્રેષ્ઠ શૈક્ષણિક સ્ત્રોત</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1, backgroundColor: Colors.primary,
    alignItems: 'center', justifyContent: 'center', padding: Spacing.xl,
  },
  logo:    { fontSize: 72, marginBottom: Spacing.md },
  appName: { fontSize: 40, fontWeight: '800', color: Colors.white, letterSpacing: 1 },
  tagline: { fontSize: FontSize.xl, color: 'rgba(255,255,255,0.8)', marginBottom: Spacing.sm },
  sub:     { fontSize: FontSize.md, color: 'rgba(255,255,255,0.65)', textAlign: 'center', marginTop: Spacing.sm },
});

export default SplashScreen;
