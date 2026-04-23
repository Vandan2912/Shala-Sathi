import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';

const TOOLS = [
  {
    id: 'periodic',
    icon: '⚗️',
    title: 'આવર્ત કોષ્ટક',
    subtitle: 'Periodic Table — ૧૧૮ તત્વ',
    screen: 'PeriodicTable',
    bg: '#1565C0',
  },
  // Future tools can be added here
];

const ToolboxScreen = ({navigation}: any) => (
  <View style={styles.flex}>
    <Header title="ટૂલ બોક્સ" onBack={() => navigation.goBack()} />
    <FlatList
      data={TOOLS}
      keyExtractor={i => i.id}
      contentContainerStyle={styles.list}
      renderItem={({item}) => (
        <TouchableOpacity
          style={[styles.card, {backgroundColor: item.bg}]}
          onPress={() => navigation.navigate(item.screen)}
          activeOpacity={0.85}>
          <Text style={styles.icon}>{item.icon}</Text>
          <View style={styles.info}>
            <Text style={styles.title}>{item.title}</Text>
            <Text style={styles.sub}>{item.subtitle}</Text>
          </View>
          <Text style={styles.arrow}>›</Text>
        </TouchableOpacity>
      )}
    />
  </View>
);

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  list: {padding: Spacing.md},
  card: {
    flexDirection: 'row',
    alignItems: 'center',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    marginBottom: Spacing.sm,
    elevation: 3,
    shadowColor: '#000',
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.2,
    shadowRadius: 4,
  },
  icon: {fontSize: 40, marginRight: Spacing.md},
  info: {flex: 1},
  title: {fontSize: FontSize.lg, fontWeight: '700', color: Colors.white},
  sub: {fontSize: FontSize.sm, color: 'rgba(255,255,255,0.8)', marginTop: 2},
  arrow: {fontSize: 26, color: 'rgba(255,255,255,0.7)'},
});

export default ToolboxScreen;
