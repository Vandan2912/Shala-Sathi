import React, { useState, useRef } from 'react';
import {
  View, Text, TextInput, TouchableOpacity, StyleSheet,
  ActivityIndicator, Alert, KeyboardAvoidingView, Platform,
} from 'react-native';
import { confirmOTP } from '../services/firebase';
import { Colors, FontSize, Spacing, Radius } from '../theme/colors';
import Header from '../components/Header';

const OTPScreen = ({ navigation, route }: any) => {
  const { verificationId, phone } = route.params;
  const [otp, setOtp]       = useState(['', '', '', '', '', '']);
  const [loading, setLoading] = useState(false);
  const inputs                = useRef<(TextInput | null)[]>([]);

  const handleChange = (val: string, idx: number) => {
    const updated = [...otp];
    updated[idx] = val;
    setOtp(updated);
    if (val && idx < 5) inputs.current[idx + 1]?.focus();
  };

  const handleKeyPress = (e: any, idx: number) => {
    if (e.nativeEvent.key === 'Backspace' && !otp[idx] && idx > 0)
      inputs.current[idx - 1]?.focus();
  };

  const handleVerify = async () => {
    const code = otp.join('');
    if (code.length !== 6) { Alert.alert('ભૂલ', '6 અંકનો OTP દાખલ કરો'); return; }
    setLoading(true);
    try {
      await confirmOTP(verificationId, code);
      navigation.replace('Home');
    } catch {
      Alert.alert('ભૂલ', 'OTP ખોટો છે. ફરી પ્રયત્ન કરો.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <KeyboardAvoidingView
      style={{ flex: 1, backgroundColor: Colors.background }}
      behavior={Platform.OS === 'ios' ? 'padding' : undefined}>
      <Header title="OTP ચકાસો" onBack={() => navigation.goBack()} />
      <View style={styles.container}>
        <Text style={styles.heading}>OTP ચકાસો</Text>
        <Text style={styles.sub}>{phone} પર 6 અંકનો OTP મોકલ્યો છે</Text>

        <View style={styles.otpRow}>
          {otp.map((digit, idx) => (
            <TextInput
              key={idx}
              ref={r => { inputs.current[idx] = r; }}
              style={[styles.otpBox, digit ? styles.otpBoxFilled : null]}
              keyboardType="number-pad"
              maxLength={1}
              value={digit}
              onChangeText={v => handleChange(v, idx)}
              onKeyPress={e => handleKeyPress(e, idx)}
              selectTextOnFocus
            />
          ))}
        </View>

        <TouchableOpacity
          style={[styles.btn, loading && styles.btnDisabled]}
          onPress={handleVerify}
          disabled={loading}
          activeOpacity={0.85}>
          {loading
            ? <ActivityIndicator color={Colors.white} />
            : <Text style={styles.btnText}>ચકાસો</Text>}
        </TouchableOpacity>

        <TouchableOpacity style={styles.resend} onPress={() => navigation.goBack()}>
          <Text style={styles.resendText}>OTP ફરીથી મોકલો</Text>
        </TouchableOpacity>
      </View>
    </KeyboardAvoidingView>
  );
};

const styles = StyleSheet.create({
  container:    { flex: 1, padding: Spacing.lg, paddingTop: 40 },
  heading:      { fontSize: FontSize.xxl, fontWeight: '700', color: Colors.text },
  sub:          { fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 8, marginBottom: 32 },
  otpRow:       { flexDirection: 'row', justifyContent: 'space-between', marginBottom: 32 },
  otpBox:       { width: 48, height: 56, borderWidth: 2, borderColor: Colors.border, borderRadius: Radius.sm, textAlign: 'center', fontSize: FontSize.xl, fontWeight: '700', color: Colors.text, backgroundColor: Colors.white },
  otpBoxFilled: { borderColor: Colors.primary, backgroundColor: Colors.primaryFaint },
  btn:          { backgroundColor: Colors.primary, borderRadius: Radius.md, paddingVertical: Spacing.md, alignItems: 'center', elevation: 2 },
  btnDisabled:  { opacity: 0.6 },
  btnText:      { color: Colors.white, fontSize: FontSize.lg, fontWeight: '700' },
  resend:       { alignItems: 'center', marginTop: Spacing.lg },
  resendText:   { color: Colors.primary, fontSize: FontSize.md, fontWeight: '600' },
});

export default OTPScreen;
