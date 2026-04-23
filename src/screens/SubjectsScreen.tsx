import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator} from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import {fetchSubjects} from '../services/firebase';
import {Colors, Spacing} from '../theme/colors';
import {showInterstitialAd} from '../services/ads';

const SUBJECT_ICONS: Record<string, string> = {
  gujarati: '🔤', english: '🔡', hindi: '🔤', maths: '🔢',
  science: '🔬', social: '🌍', sanskrit: '🕉️', computer: '💻',
};

const MOCK_SUBJECTS = [
  {id: 's1', name: 'ગુજરાતી', icon: '🔤'},
  {id: 's2', name: 'અંગ્રેજી', icon: '🔡'},
  {id: 's3', name: 'હિન્દી', icon: '🔤'},
  {id: 's4', name: 'ગણિત', icon: '🔢'},
  {id: 's5', name: 'વિજ્ઞાન', icon: '🔬'},
  {id: 's6', name: 'સામાજિક વિજ્ઞાન', icon: '🌍'},
  {id: 's7', name: 'સંસ્કૃત', icon: '🕉️'},
];

const SubjectsScreen = ({navigation, route}: any) => {
  const {standardId, standardName} = route.params;
  const [subjects, setSubjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchSubjects(standardId)
      .then(d => setSubjects(d.length ? d : MOCK_SUBJECTS))
      .catch(() => setSubjects(MOCK_SUBJECTS))
      .finally(() => setLoading(false));
  }, [standardId]);

  const handlePress = (item: any) => {
    showInterstitialAd(() => {
      navigation.navigate('Years', {
        standardId,
        standardName,
        subjectId: item.id,
        subjectName: item.name,
      });
    });
  };

  if (loading) {
    return (
      <View style={styles.flex}>
        <Header title={standardName} onBack={() => navigation.goBack()} />
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header title={standardName} onBack={() => navigation.goBack()} />
      <FlatList
        data={subjects}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState message="કોઈ વિષય મળ્યો નથી" />}
        renderItem={({item}) => (
          <ListItem
            title={item.name}
            icon={item.icon || '📖'}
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

export default SubjectsScreen;
