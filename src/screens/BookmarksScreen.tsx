import React, {useState, useEffect} from 'react';
import {View, FlatList, StyleSheet, ActivityIndicator} from 'react-native';
import { auth } from '../services/firebase';
import Header from '../components/Header';
import ListItem from '../components/ListItem';
import EmptyState from '../components/EmptyState';
import {fetchBookmarks, removeBookmark} from '../services/firebase';
import {Colors, Spacing} from '../theme/colors';

const BookmarksScreen = ({navigation}: any) => {
  const [bookmarks, setBookmarks] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const uid = auth.currentUser?.uid;

  useEffect(() => {
    if (!uid) {setLoading(false); return;}
    fetchBookmarks(uid)
      .then(setBookmarks)
      .catch(() => {})
      .finally(() => setLoading(false));
  }, [uid]);

  const handleOpen = (item: any) => {
    navigation.navigate('PDFViewer', {
      title: item.title,
      storagePath: item.storagePath,
      pdfUrl: item.pdfUrl,
    });
  };

  if (loading) {
    return (
      <View style={styles.flex}>
        <Header title="બૂકમાર્ક" onBack={() => navigation.goBack()} />
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      </View>
    );
  }

  return (
    <View style={styles.flex}>
      <Header title="બૂકમાર્ક" onBack={() => navigation.goBack()} />
      <FlatList
        data={bookmarks}
        keyExtractor={i => i.id}
        contentContainerStyle={styles.list}
        ListEmptyComponent={
          <EmptyState
            emoji="🔖"
            message="કોઈ બૂકમાર્ક નથી"
            sub="PDF જોતી વખતે ☆ દબાવો"
          />
        }
        renderItem={({item}) => (
          <ListItem
            title={item.title}
            subtitle={item.subtitle || ''}
            icon="📄"
            onPress={() => handleOpen(item)}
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

export default BookmarksScreen;
