import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, KeyboardAvoidingView, Platform,
  ScrollView, Alert,
} from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { FirebaseRecaptchaVerifierModal } from 'expo-firebase-recaptcha';
import { sendOTP, firebaseConfig } from '../services/firebase';
import { Colors, FontSize, Spacing, Radius } from '../theme/colors';

const LoginScreen = ({ navigation }: any) => {
  const [phone, setPhone]     = useState('');
  const [loading, setLoading] = useState(false);
  const recaptchaRef          = useRef<any>(null);

  const handleSendOTP = async () => {
    const cleaned = phone.replace(/\D/g, '');
    if (cleaned.length !== 10) {
      Alert.alert('ભૂલ', '10 અંકનો મોબાઇલ નંબર દાખલ કરો');
      return;
    }
    setLoading(true);
    try {
      const confirmation = await sendOTP('+91' + cleaned, recaptchaRef.current);
      navigation.navigate('OTP', {
        verificationId: confirmation.verificationId,
        phone: '+91' + cleaned,
      });
    } catch (e: any) {
      Alert.alert('ભૂલ', e.message || 'OTP મોકલવામાં ભૂલ. ફરી પ્રયત્ન કરો.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView style={{ flex: 1 }} behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <StatusBar style="light" backgroundColor={Colors.primary} />
      <FirebaseRecaptchaVerifierModal
        ref={recaptchaRef}
        firebaseConfig={firebaseConfig}
      />
      <ScrollView contentContainerStyle={styles.container} keyboardShouldPersistTaps="handled">
        <View style={styles.topSection}>
          <Text style={styles.logo}>📚</Text>
          <Text style={styles.appName}>શાળા સાથી</Text>
          <Text style={styles.welcome}>વિદ્યાર્થીઓ માટે શ્રેષ્ઠ</Text>
        </View>

        <View style={styles.card}>
          <Text style={styles.heading}>લૉગ ઇન કરો</Text>
          <Text style={styles.hint}>મોબાઇલ નંબર દ્વારા OTP</Text>

          <View style={styles.inputRow}>
            <View style={styles.countryCode}>
              <Text style={styles.countryText}>🇮🇳 +91</Text>
            </View>
            <TextInput
              style={styles.input}
              placeholder="10 અંકનો નંબર"
              placeholderTextColor={Colors.textMuted}
              keyboardType="number-pad"
              maxLength={10}
              value={phone}
              onChangeText={setPhone}
            />
          </View>

          <TouchableOpacity
            style={[styles.btn, loading && styles.btnDisabled]}
            onPress={handleSendOTP}
            disabled={loading}
            activeOpacity={0.85}>
            {loading
              ? <ActivityIndicator color={Colors.white} />
              : <Text style={styles.btnText}>OTP મોકલો</Text>}
          </TouchableOpacity>

          <Text style={styles.terms}>
            લૉગ ઇન કરીને તમે અમારી ઉપયોગ નીતિ સ્વીકારો છો
          </Text>
        </View>
      </ScrollView>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container:   { flexGrow: 1, backgroundColor: Colors.primary },
  topSection:  { alignItems: 'center', paddingTop: 60, paddingBottom: 40 },
  logo:        { fontSize: 60, marginBottom: Spacing.sm },
  appName:     { fontSize: 32, fontWeight: '800', color: Colors.white },
  welcome:     { fontSize: FontSize.md, color: 'rgba(255,255,255,0.75)', marginTop: 4 },
  card:        { backgroundColor: Colors.white, borderTopLeftRadius: 28, borderTopRightRadius: 28, flex: 1, padding: Spacing.lg, paddingTop: 32 },
  heading:     { fontSize: FontSize.xxl, fontWeight: '700', color: Colors.text },
  hint:        { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 4, marginBottom: Spacing.lg },
  inputRow:    { flexDirection: 'row', borderWidth: 1.5, borderColor: Colors.border, borderRadius: Radius.md, marginBottom: Spacing.md, overflow: 'hidden' },
  countryCode: { paddingHorizontal: Spacing.sm, justifyContent: 'center', backgroundColor: Colors.primaryFaint, borderRightWidth: 1, borderColor: Colors.border },
  countryText: { fontSize: FontSize.md, color: Colors.text, fontWeight: '600' },
  input:       { flex: 1, paddingHorizontal: Spacing.md, paddingVertical: Spacing.md, fontSize: FontSize.lg, color: Colors.text },
  btn:         { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', marginTop: Spacing.sm, elevation: 2 },
  btnDisabled: { opacity: 0.6 },
  btnText:     { color: Colors.white, fontSize: FontSize.lg, fontWeight: '700' },
  terms:       { fontSize: FontSize.xs, color: Colors.textMuted, textAlign: 'center', marginTop: Spacing.lg },
});

export default LoginScreen;
