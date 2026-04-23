import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator} from 'react-native';
import Header from '../components/Header';
import StandardCard from '../components/StandardCard';
import EmptyState from '../components/EmptyState';
import {fetchStandards} from '../services/firebase';
import {Colors, Spacing} from '../theme/colors';
import {showInterstitialAd} from '../services/ads';

const MOCK_STANDARDS = Array.from({length: 12}, (_, i) => ({
  id: `std_${i + 1}`,
  name: `${i + 1}`,
  label: `ધોરણ ${['એક','બે','ત્રણ','ચાર','પાંચ','છ','સાત','આઠ','નવ','દસ','અગિયાર','બાર'][i]}`,
  order: i + 1,
}));

const AllStandardsScreen = ({navigation}: any) => {
  const [standards, setStandards] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStandards()
      .then(data => setStandards(data.length ? data : MOCK_STANDARDS))
      .catch(() => setStandards(MOCK_STANDARDS))
      .finally(() => setLoading(false));
  }, []);

  const handlePress = (item: any) => {
    showInterstitialAd(() => {
      navigation.navigate('Subjects', {
        standardId: item.id,
        standardName: `ધોરણ ${item.name}`,
      });
    });
  };

  if (loading) {
    return (
      <View style={styles.flex}>
        <Header title="તમામ ધોરણ" onBack={() => navigation.goBack()} />
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header title="તમામ ધોરણ" onBack={() => navigation.goBack()} />
      <FlatList
        data={standards}
        keyExtractor={i => i.id}
        numColumns={2}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="કોઈ ધોરણ મળ્યાં નથી" />}
        renderItem={({item, index}) => (
          <StandardCard
            standard={item.name}
            subtitle={item.label}
            index={index}
            onPress={() => handlePress(item)}
          />
        )}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  loader: {flex: 1},
  list: {padding: Spacing.sm},
});

export default AllStandardsScreen;
