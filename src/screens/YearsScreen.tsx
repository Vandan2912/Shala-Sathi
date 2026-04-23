import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator} from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import {fetchYears} from '../services/firebase';
import {Colors, Spacing} from '../theme/colors';
import {showInterstitialAd} from '../services/ads';

const MOCK_YEARS = [
  {id: 'y2024', year: '2024', label: 'March 2024'},
  {id: 'y2023', year: '2023', label: 'March 2023'},
  {id: 'y2022', year: '2022', label: 'March 2022'},
  {id: 'y2021', year: '2021', label: 'March 2021'},
  {id: 'y2020', year: '2020', label: 'March 2020'},
];

const YearsScreen = ({navigation, route}: any) => {
  const {standardId, standardName, subjectId, subjectName} = route.params;
  const [years, setYears] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchYears(standardId, subjectId)
      .then(d => setYears(d.length ? d : MOCK_YEARS))
      .catch(() => setYears(MOCK_YEARS))
      .finally(() => setLoading(false));
  }, [standardId, subjectId]);

  const handlePress = (item: any) => {
    showInterstitialAd(() => {
      navigation.navigate('PDFList', {
        standardId, standardName, subjectId, subjectName,
        yearId: item.id, yearLabel: item.label || item.year,
      });
    });
  };

  if (loading) {
    return (
      <View style={styles.flex}>
        <Header title={subjectName} onBack={() => navigation.goBack()} />
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header title={subjectName} onBack={() => navigation.goBack()} />
      <FlatList
        data={years}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="કોઈ વર્ષ મળ્યું નથી" />}
        renderItem={({item}) => (
          <ListItem
            title={item.label || item.year}
            subtitle={standardName}
            icon="📅"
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
  list: {paddingVertical: Spacing.sm},
});

export default YearsScreen;
