import React, {useState, useEffect} from 'react';
import {
  View,
  StyleSheet,
  ActivityIndicator,
  Text,
  Platform,
} from 'react-native';
import Pdf from 'react-native-pdf';
import {getPDFDownloadURL} from '../services/firebase';
import Header from '../components/Header';
import {Colors, FontSize, Spacing} from '../theme/colors';

const PDFViewerScreen = ({navigation, route}: any) => {
  const {title, storagePath, pdfUrl} = route.params;
  const [url, setUrl] = useState<string | null>(pdfUrl || null);
  const [loading, setLoading] = useState(!pdfUrl);
  const [error, setError] = useState('');

  useEffect(() => {
    if (pdfUrl) return;
    if (!storagePath) {
      setError('PDF path મળ્યો નથી');
      setLoading(false);
      return;
    }
    getPDFDownloadURL(storagePath)
      .then(u => {
        setUrl(u);
        setLoading(false);
      })
      .catch(() => {
        setError('PDF લોડ કરવામાં ભૂલ. ઇન્ટરનેટ તપાસો.');
        setLoading(false);
      });
  }, [storagePath, pdfUrl]);

  return (
    <View style={styles.flex}>
      <Header title={title} onBack={() => navigation.goBack()} />

      {loading && (
        <View style={styles.center}>
          <ActivityIndicator size="large" color={Colors.primary} />
          <Text style={styles.loadingText}>PDF લોડ થઈ રહ્યો છે...</Text>
        </View>
      )}

      {error ? (
        <View style={styles.center}>
          <Text style={styles.error}>{error}</Text>
        </View>
      ) : null}

      {url && !loading && (
        <Pdf
          source={{uri: url, cache: true}}
          style={styles.pdf}
          trustAllCerts={Platform.OS === 'android'}
          onLoadComplete={(pages) => console.log(`Loaded ${pages} pages`)}
          onError={() => setError('PDF ખોલવામાં ભૂલ.')}
          enablePaging
        />
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  pdf: {flex: 1, width: '100%', backgroundColor: Colors.background},
  center: {
    flex: 1, alignItems: 'center', justifyContent: 'center',
    padding: Spacing.lg,
  },
  loadingText: {
    marginTop: Spacing.sm,
    fontSize: FontSize.sm,
    color: Colors.textSecondary,
  },
  error: {
    fontSize: FontSize.md,
    color: Colors.error,
    textAlign: 'center',
  },
});

export default PDFViewerScreen;
