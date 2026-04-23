import React from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
} from 'react-native';
import Header from '../components/Header';
import {CATEGORY_COLORS, Element} from '../data/elements';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';

const Row = ({label, value}: {label: string; value: string}) => (
  <View style={styles.row}>
    <Text style={styles.rowLabel}>{label}</Text>
    <Text style={styles.rowValue}>{value}</Text>
  </View>
);

const ElementDetailScreen = ({navigation, route}: any) => {
  const element: Element = route.params.element;
  const bg = CATEGORY_COLORS[element.category] || Colors.primary;

  return (
    <View style={styles.flex}>
      <Header title={element.nameGu} onBack={() => navigation.goBack()} />
      <ScrollView contentContainerStyle={styles.content}>
        {/* Hero */}
        <View style={[styles.hero, {backgroundColor: bg}]}>
          <Text style={styles.atomicNum}>{element.atomicNumber}</Text>
          <Text style={styles.symbol}>{element.symbol}</Text>
          <Text style={styles.nameGu}>{element.nameGu}</Text>
          <Text style={styles.nameEn}>{element.name}</Text>
          <View style={styles.massBadge}>
            <Text style={styles.massText}>{element.atomicMass} u</Text>
          </View>
        </View>

        {/* Category badge */}
        <View style={styles.catRow}>
          <View style={[styles.catBadge, {backgroundColor: bg + '22'}]}>
            <View style={[styles.catDot, {backgroundColor: bg}]} />
            <Text style={[styles.catText, {color: bg}]}>{element.category}</Text>
          </View>
          <Text style={styles.period}>
            Period {element.period}  |  Group {element.group ?? 'N/A'}
          </Text>
        </View>

        {/* Properties */}
        <View style={styles.card}>
          <Text style={styles.cardTitle}>ભૌતિક ગુણ</Text>
          <Row label="ગલનબિંદુ" value={element.meltingPoint} />
          <Row label="ઉત્કળનબિંદુ" value={element.boilingPoint} />
          <Row label="ઘનત્વ" value={element.density} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>રાસાયણિક ગુણ</Text>
          <Row label="ઈ. ગોઠવણ" value={element.electronConfig} />
          <Row label="ઈ. ઋણતા" value={element.electronegativity} />
        </View>

        <View style={styles.card}>
          <Text style={styles.cardTitle}>શોધ</Text>
          <Row label="શોધ" value={element.discoveredBy} />
        </View>

        <View style={[styles.card, styles.descCard]}>
          <Text style={styles.cardTitle}>વિષ</Text>
          <Text style={styles.desc}>{element.description}</Text>
        </View>
      </ScrollView>
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  content: {paddingBottom: 32},
  hero: {
    alignItems: 'center',
    paddingTop: 28,
    paddingBottom: 24,
  },
  atomicNum: {
    fontSize: FontSize.md,
    color: 'rgba(255,255,255,0.8)',
    fontWeight: '700',
  },
  symbol: {
    fontSize: 72,
    fontWeight: '900',
    color: Colors.white,
    lineHeight: 80,
  },
  nameGu: {fontSize: FontSize.xl, color: Colors.white, fontWeight: '700'},
  nameEn: {
    fontSize: FontSize.sm,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 2,
  },
  massBadge: {
    marginTop: 10,
    backgroundColor: 'rgba(255,255,255,0.2)',
    borderRadius: Radius.full,
    paddingHorizontal: 16,
    paddingVertical: 4,
  },
  massText: {color: Colors.white, fontWeight: '700', fontSize: FontSize.md},
  catRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.sm,
  },
  catBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
  },
  catDot: {width: 8, height: 8, borderRadius: 4, marginRight: 6},
  catText: {fontSize: FontSize.sm, fontWeight: '700'},
  period: {fontSize: FontSize.xs, color: Colors.textSecondary},
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    marginHorizontal: Spacing.md,
    marginBottom: Spacing.sm,
    padding: Spacing.md,
    elevation: 1,
  },
  descCard: {},
  cardTitle: {
    fontSize: FontSize.sm,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.sm,
    textTransform: 'uppercase',
    letterSpacing: 0.5,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    paddingVertical: 6,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
  },
  rowLabel: {fontSize: FontSize.sm, color: Colors.textSecondary, flex: 1},
  rowValue: {
    fontSize: FontSize.sm,
    color: Colors.text,
    fontWeight: '600',
    flex: 1,
    textAlign: 'right',
  },
  desc: {
    fontSize: FontSize.md,
    color: Colors.text,
    lineHeight: 24,
  },
});

export default ElementDetailScreen;
