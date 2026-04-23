import React, {useState} from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  TextInput,
  FlatList,
} from 'react-native';
import Header from '../components/Header';
import {ELEMENTS, CATEGORY_COLORS, Element} from '../data/elements';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';

const PeriodicTableScreen = ({navigation}: any) => {
  const [search, setSearch] = useState('');
  const [selectedCat, setSelectedCat] = useState('');

  const categories = Array.from(new Set(ELEMENTS.map(e => e.category)));

  const filtered = ELEMENTS.filter(el => {
    const q = search.toLowerCase();
    const matchSearch =
      !q ||
      el.name.toLowerCase().includes(q) ||
      el.nameGu.includes(q) ||
      el.symbol.toLowerCase().includes(q) ||
      String(el.atomicNumber).includes(q);
    const matchCat = !selectedCat || el.category === selectedCat;
    return matchSearch && matchCat;
  });

  const renderElement = ({item}: {item: Element}) => {
    const bg = CATEGORY_COLORS[item.category] || Colors.primary;
    return (
      <TouchableOpacity
        style={[styles.cell, {backgroundColor: bg}]}
        onPress={() => navigation.navigate('ElementDetail', {element: item})}
        activeOpacity={0.85}>
        <Text style={styles.atomicNum}>{item.atomicNumber}</Text>
        <Text style={styles.symbol}>{item.symbol}</Text>
        <Text style={styles.elName} numberOfLines={1}>{item.nameGu}</Text>
        <Text style={styles.mass}>{item.atomicMass}</Text>
      </TouchableOpacity>
    );
  };

  return (
    <View style={styles.flex}>
      <Header title="આવર્ત કોષ્ટક" onBack={() => navigation.goBack()} />

      {/* Search */}
      <View style={styles.searchRow}>
        <TextInput
          style={styles.searchInput}
          placeholder="🔍  નામ, સૂત્ર, ક્રમ..."
          placeholderTextColor={Colors.textMuted}
          value={search}
          onChangeText={setSearch}
        />
      </View>

      {/* Category filter */}
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        style={styles.catBar}
        contentContainerStyle={styles.catContent}>
        <TouchableOpacity
          style={[styles.catChip, !selectedCat && styles.catChipActive]}
          onPress={() => setSelectedCat('')}>
          <Text style={[styles.catLabel, !selectedCat && styles.catLabelActive]}>
            બધા
          </Text>
        </TouchableOpacity>
        {categories.map(cat => (
          <TouchableOpacity
            key={cat}
            style={[
              styles.catChip,
              selectedCat === cat && styles.catChipActive,
              {borderLeftColor: CATEGORY_COLORS[cat]},
            ]}
            onPress={() => setSelectedCat(selectedCat === cat ? '' : cat)}>
            <View
              style={[styles.catDot, {backgroundColor: CATEGORY_COLORS[cat]}]}
            />
            <Text
              style={[
                styles.catLabel,
                selectedCat === cat && styles.catLabelActive,
              ]}
              numberOfLines={1}>
              {cat}
            </Text>
          </TouchableOpacity>
        ))}
      </ScrollView>

      {/* Legend */}
      <Text style={styles.count}>
        {filtered.length} તત્વ
      </Text>

      {/* Grid */}
      <FlatList
        data={filtered}
        keyExtractor={e => String(e.atomicNumber)}
        renderItem={renderElement}
        numColumns={3}
        contentContainerStyle={styles.grid}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  searchRow: {
    paddingHorizontal: Spacing.md,
    paddingTop: Spacing.sm,
    paddingBottom: 4,
  },
  searchInput: {
    backgroundColor: Colors.white,
    borderRadius: Radius.md,
    paddingHorizontal: Spacing.md,
    paddingVertical: 10,
    fontSize: FontSize.md,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catBar: {maxHeight: 48, backgroundColor: Colors.white},
  catContent: {
    paddingHorizontal: Spacing.sm,
    paddingVertical: 8,
    alignItems: 'center',
  },
  catChip: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 10,
    paddingVertical: 4,
    borderRadius: Radius.full,
    marginRight: 6,
    backgroundColor: Colors.background,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  catChipActive: {backgroundColor: Colors.primaryFaint, borderColor: Colors.primary},
  catDot: {width: 8, height: 8, borderRadius: 4, marginRight: 4},
  catLabel: {fontSize: FontSize.xs, color: Colors.textSecondary, fontWeight: '500'},
  catLabelActive: {color: Colors.primary, fontWeight: '700'},
  count: {
    fontSize: FontSize.xs,
    color: Colors.textMuted,
    paddingHorizontal: Spacing.md,
    paddingVertical: 4,
  },
  grid: {padding: Spacing.sm, paddingBottom: 32},
  cell: {
    flex: 1,
    margin: 4,
    borderRadius: Radius.sm,
    padding: 6,
    alignItems: 'center',
    minHeight: 80,
    elevation: 1,
  },
  atomicNum: {
    fontSize: 9,
    color: 'rgba(255,255,255,0.9)',
    alignSelf: 'flex-start',
    fontWeight: '600',
  },
  symbol: {
    fontSize: FontSize.xl,
    fontWeight: '800',
    color: Colors.white,
    marginVertical: 1,
  },
  elName: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.9)',
    textAlign: 'center',
  },
  mass: {
    fontSize: 8,
    color: 'rgba(255,255,255,0.75)',
    marginTop: 1,
  },
});

export default PeriodicTableScreen;
