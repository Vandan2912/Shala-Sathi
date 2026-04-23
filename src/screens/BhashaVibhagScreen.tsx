import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  TouchableOpacity,
  FlatList,
  StyleSheet,
  ActivityIndicator,
  ScrollView,
} from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import {fetchBhashaCategories, fetchBhashaTopics} from '../services/firebase';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';
import {showInterstitialAd} from '../services/ads';

const MOCK_CATEGORIES = [
  {id: 'patra', name: 'પત્ર લેખન', icon: '✉️'},
  {id: 'nibandh', name: 'નિબંધ', icon: '📝'},
  {id: 'memo', name: 'મેમો / સૂચના', icon: '📋'},
  {id: 'varta', name: 'વાર્તા', icon: '📖'},
  {id: 'kavita', name: 'કવિતા', icon: '🎵'},
  {id: 'application', name: 'અરજી', icon: '📃'},
];

const MOCK_TOPICS: Record<string, any[]> = {
  patra: [
    {id: 't1', title: 'મિત્રને પત્ર', subtitle: 'અનૌપચારિક'},
    {id: 't2', title: 'પ્રિન્સિપાલ ને પત્ર', subtitle: 'ઔપચારિક'},
    {id: 't3', title: 'સરકારી ઑફિસ ને પત્ર', subtitle: 'ઔપચારિક'},
  ],
  nibandh: [
    {id: 'n1', title: 'ગાય', subtitle: 'પ્રાણી'},
    {id: 'n2', title: 'દિવાળી', subtitle: 'તહેવાર'},
    {id: 'n3', title: 'મારો દેશ ભારત', subtitle: 'રાષ્ટ્રીય'},
  ],
  memo: [
    {id: 'm1', title: 'ઑફિસ મેમો', subtitle: 'સૂચના'},
    {id: 'm2', title: 'સ્કૂલ સૂચના', subtitle: 'જાહેરાત'},
  ],
  varta: [{id: 'v1', title: 'સસ્સો અને કૂતરો', subtitle: 'નૈતિક વાર્તા'}],
  kavita: [{id: 'k1', title: 'ઝીલ', subtitle: 'પ્રકૃતિ'}],
  application: [
    {id: 'a1', title: 'નોકરી અરજી', subtitle: 'ઔપચારિક'},
    {id: 'a2', title: 'રજાની અરજી', subtitle: 'વિદ્યાર્થી'},
  ],
};

const BhashaVibhagScreen = ({navigation}: any) => {
  const [categories, setCategories] = useState<any[]>([]);
  const [selected, setSelected] = useState('');
  const [topics, setTopics] = useState<any[]>([]);
  const [loadingCat, setLoadingCat] = useState(true);
  const [loadingTopics, setLoadingTopics] = useState(false);

  useEffect(() => {
    fetchBhashaCategories()
      .then(d => {
        const cats = d.length ? d : MOCK_CATEGORIES;
        setCategories(cats);
        const first = cats[0]?.id;
        if (first) {
          setSelected(first);
          loadTopics(first);
        }
      })
      .catch(() => {
        setCategories(MOCK_CATEGORIES);
        setSelected(MOCK_CATEGORIES[0].id);
        loadTopics(MOCK_CATEGORIES[0].id);
      })
      .finally(() => setLoadingCat(false));
  }, []);

  const loadTopics = (catId: string) => {
    setLoadingTopics(true);
    fetchBhashaTopics(catId)
      .then(d => setTopics(d.length ? d : MOCK_TOPICS[catId] || []))
      .catch(() => setTopics(MOCK_TOPICS[catId] || []))
      .finally(() => setLoadingTopics(false));
  };

  const handleCatSelect = (catId: string) => {
    setSelected(catId);
    loadTopics(catId);
  };

  const handleTopicPress = (item: any) => {
    showInterstitialAd(() => {
      navigation.navigate('ContentDetail', {
        categoryId: selected,
        topicId: item.id,
        title: item.title,
      });
    });
  };

  return (
    <View style={styles.flex}>
      <Header title="ભાષા વિભાગ" onBack={() => navigation.goBack()} />

      {loadingCat ? (
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      ) : (
        <>
          {/* Tabs */}
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            style={styles.tabBar}
            contentContainerStyle={styles.tabContent}>
            {categories.map(cat => (
              <TouchableOpacity
                key={cat.id}
                style={[styles.tab, selected === cat.id && styles.tabActive]}
                onPress={() => handleCatSelect(cat.id)}
                activeOpacity={0.8}>
                <Text style={styles.tabIcon}>{cat.icon || '📌'}</Text>
                <Text
                  style={[
                    styles.tabLabel,
                    selected === cat.id && styles.tabLabelActive,
                  ]}
                  numberOfLines={1}>
                  {cat.name}
                </Text>
              </TouchableOpacity>
            ))}
          </ScrollView>

          {/* Topics */}
          {loadingTopics ? (
            <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
          ) : (
            <FlatList
              data={topics}
              keyExtractor={i => i.id}
              contentContainerStyle={styles.list}
              ListEmptyComponent={
                <EmptyState emoji="📝" message="આ વિભાગ ટૂંક સમયમાં ઉપલ્બ્ધ" />
              }
              renderItem={({item}) => (
                <ListItem
                  title={item.title}
                  subtitle={item.subtitle}
                  icon="📝"
                  onPress={() => handleTopicPress(item)}
                />
              )}
            />
          )}
        </>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  loader: {flex: 1},
  tabBar: {
    backgroundColor: Colors.white,
    borderBottomWidth: 1,
    borderBottomColor: Colors.divider,
    maxHeight: 72,
  },
  tabContent: {paddingHorizontal: Spacing.sm, paddingVertical: Spacing.sm},
  tab: {
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: 6,
    marginRight: 6,
    borderRadius: Radius.full,
    backgroundColor: Colors.background,
    minWidth: 80,
  },
  tabActive: {backgroundColor: Colors.primaryFaint},
  tabIcon: {fontSize: 20},
  tabLabel: {
    fontSize: FontSize.xs,
    color: Colors.textSecondary,
    marginTop: 2,
    fontWeight: '500',
  },
  tabLabelActive: {color: Colors.primary, fontWeight: '700'},
  list: {paddingVertical: Spacing.sm},
});

export default BhashaVibhagScreen;
