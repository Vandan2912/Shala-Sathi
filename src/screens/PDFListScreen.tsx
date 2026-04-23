import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator} from 'react-native';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import {fetchPDFs} from '../services/firebase';
import {Colors, Spacing} from '../theme/colors';
import {showInterstitialAd} from '../services/ads';

const MOCK_PDFS = [
  {id: 'p1', title: 'પ્રશ્નપત્ર - ૧', storagePath: 'pdfs/sample.pdf'},
  {id: 'p2', title: 'પ્રશ્નપત્ર - ૨', storagePath: 'pdfs/sample.pdf'},
  {id: 'p3', title: 'ઉત્તરવહી', storagePath: 'pdfs/sample.pdf'},
];

const PDFListScreen = ({navigation, route}: any) => {
  const {standardId, standardName, subjectId, subjectName, yearId, yearLabel} =
    route.params;
  const [pdfs, setPdfs] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchPDFs(standardId, subjectId, yearId)
      .then(d => setPdfs(d.length ? d : MOCK_PDFS))
      .catch(() => setPdfs(MOCK_PDFS))
      .finally(() => setLoading(false));
  }, [standardId, subjectId, yearId]);

  const handlePress = (item: any) => {
    showInterstitialAd(() => {
      navigation.navigate('PDFViewer', {
        title: item.title,
        storagePath: item.storagePath,
        pdfUrl: item.pdfUrl,
      });
    });
  };

  if (loading) {
    return (
      <View style={styles.flex}>
        <Header title={yearLabel} onBack={() => navigation.goBack()} />
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header title={yearLabel} onBack={() => navigation.goBack()} />
      <FlatList
        data={pdfs}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={<EmptyState emoji="📄" message="કોઈ PDF મળ્યો નથી" />}
        renderItem={({item}) => (
          <ListItem
            title={item.title}
            subtitle={`${standardName} • ${subjectName}`}
            icon="📄"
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

export default PDFListScreen;
