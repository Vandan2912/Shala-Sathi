import React from 'react';
import { View, Text, ScrollView, TouchableOpacity, StyleSheet } from 'react-native';
import { StatusBar } from 'expo-status-bar';
import { signOut, auth } from '../services/firebase';
import { Colors, FontSize, Spacing, Radius } from '../theme/colors';

const MENU_ITEMS = [
  { id: 'standards', icon: '🎓', title: 'તમામ ધોરણ',  subtitle: 'ધોરણ ૧ થી ૧૨',     screen: 'AllStandards', bg: Colors.primary },
  { id: 'bhasha',    icon: '✍️', title: 'ભાષા વિભાગ', subtitle: 'પત્ર, નિબંધ, મેમો', screen: 'BhashaVibhag', bg: '#00897B' },
  { id: 'toolbox',   icon: '🧰', title: 'ટૂલ બોક્સ',  subtitle: 'આવર્ત કોષ્ટક & વધુ', screen: 'Toolbox',     bg: '#7B1FA2' },
  { id: 'bookmarks', icon: '🔖', title: 'બૂકમાર્ક',   subtitle: 'સાચવેલ PDFs',        screen: 'Bookmarks',   bg: '#E65100' },
];

const QUICK_STANDARDS = ['1','2','3','4','5','6','7','8','9','10','11','12'];

const HomeScreen = ({ navigation }: any) => (
  <View style={styles.flex}>
    <StatusBar style="light" backgroundColor={Colors.primary} />

    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>નમસ્તે 👋</Text>
        <Text style={styles.appName}>શાળા સાથી</Text>
      </View>
      <TouchableOpacity
        style={styles.userIcon}
        onPress={() => signOut().then(() => navigation.replace('Login'))}>
        <Text style={styles.userEmoji}>👤</Text>
      </TouchableOpacity>
    </View>

    <ScrollView style={styles.scroll} showsVerticalScrollIndicator={false}>
      <View style={styles.section}>
        <Text style={styles.sectionTitle}>ધોરણ પ્રવેશ</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} contentContainerStyle={styles.stdRow}>
          {QUICK_STANDARDS.map(std => (
            <TouchableOpacity
              key={std}
              style={styles.stdChip}
              onPress={() => navigation.navigate('Subjects', { standardId: `std_${std}`, standardName: `ધોરણ ${std}` })}
              activeOpacity={0.8}>
              <Text style={styles.stdChipText}>{std}</Text>
              <Text style={styles.stdChipLabel}>ધો.</Text>
            </TouchableOpacity>
          ))}
        </ScrollView>
      </View>

      <View style={styles.section}>
        <Text style={styles.sectionTitle}>મુખ્ય વિભાગ</Text>
        <View style={styles.grid}>
          {MENU_ITEMS.map(item => (
            <TouchableOpacity
              key={item.id}
              style={[styles.menuCard, { backgroundColor: item.bg }]}
              onPress={() => navigation.navigate(item.screen)}
              activeOpacity={0.85}>
              <Text style={styles.menuIcon}>{item.icon}</Text>
              <Text style={styles.menuTitle}>{item.title}</Text>
              <Text style={styles.menuSub}>{item.subtitle}</Text>
            </TouchableOpacity>
          ))}
        </View>
      </View>

      <View style={[styles.section, { paddingBottom: 32 }]}>
        <TouchableOpacity style={styles.allStdBanner} onPress={() => navigation.navigate('AllStandards')} activeOpacity={0.85}>
          <View>
            <Text style={styles.bannerTitle}>📚 તમામ ધોરણ જુઓ</Text>
            <Text style={styles.bannerSub}>ધોરણ ૧ થી ૧૨ — તમામ વિષય, વર્ષ અને PDF</Text>
          </View>
          <Text style={styles.bannerArrow}>›</Text>
        </TouchableOpacity>
      </View>
    </ScrollView>
  </View>
);

const styles = StyleSheet.create({
  flex:        { flex: 1, backgroundColor: Colors.background },
  header:      { backgroundColor: Colors.primary, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingHorizontal: Spacing.lg, paddingTop: 16, paddingBottom: 20, elevation: 4 },
  greeting:    { fontSize: FontSize.sm, color: 'rgba(255,255,255,0.75)' },
  appName:     { fontSize: FontSize.xxl, fontWeight: '800', color: Colors.white },
  userIcon:    { width: 40, height: 40, borderRadius: 20, backgroundColor: 'rgba(255,255,255,0.2)', alignItems: 'center', justifyContent: 'center' },
  userEmoji:   { fontSize: 20 },
  scroll:      { flex: 1 },
  section:     { paddingHorizontal: Spacing.md, paddingTop: Spacing.lg },
  sectionTitle:{ fontSize: FontSize.md, fontWeight: '700', color: Colors.text, marginBottom: Spacing.sm, paddingLeft: 4 },
  stdRow:      { paddingVertical: 4, paddingRight: Spacing.md },
  stdChip:     { width: 58, height: 58, borderRadius: Radius.md, backgroundColor: Colors.white, alignItems: 'center', justifyContent: 'center', marginRight: Spacing.sm, elevation: 2 },
  stdChipText: { fontSize: FontSize.lg, fontWeight: '800', color: Colors.primary },
  stdChipLabel:{ fontSize: 9, color: Colors.textSecondary },
  grid:        { flexDirection: 'row', flexWrap: 'wrap', marginHorizontal: -4 },
  menuCard:    { width: '47%', margin: '1.5%', borderRadius: Radius.lg, padding: Spacing.md, minHeight: 110, justifyContent: 'flex-end', elevation: 3 },
  menuIcon:    { fontSize: 32, marginBottom: 6 },
  menuTitle:   { fontSize: FontSize.md, fontWeight: '700', color: Colors.white },
  menuSub:     { fontSize: FontSize.xs, color: 'rgba(255,255,255,0.8)', marginTop: 2 },
  allStdBanner:{ backgroundColor: Colors.white, borderRadius: Radius.lg, padding: Spacing.md, flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', borderLeftWidth: 4, borderLeftColor: Colors.primary, elevation: 1 },
  bannerTitle: { fontSize: FontSize.md, fontWeight: '700', color: Colors.text },
  bannerSub:   { fontSize: FontSize.xs, color: Colors.textSecondary, marginTop: 3 },
  bannerArrow: { fontSize: 28, color: Colors.primary },
});

export default HomeScreen;
