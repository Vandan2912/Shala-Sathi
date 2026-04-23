import React, {useState, useEffect} from 'react';
import {
  View,
  Text,
  ScrollView,
  StyleSheet,
  ActivityIndicator,
} from 'react-native';
import Header from '../components/Header';
import {fetchBhashaContent} from '../services/firebase';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';

const MOCK_CONTENT: Record<string, any> = {
  t1: {
    title: 'મિત્રને પત્ર',
    body: `[તારીખ]\n\nપ્રિય [મિત્રનું નામ],\n\nસ-સસ્નેહ,\n\nહું આશા રાખું છું કે તું સ્વસ્થ અને ખુશ હોઈશ. ઘણા સમય થી  તારો ખત મળ્યો ન હતો, તેથી મેં આ પત્ર લખ્યો.\n\n[વિષ્ ](body content here)...\n\nતારો શ્રેષ્ઠ મિત્ર,\n[તારું નામ]`,
    format: 'letter',
  },
  n1: {
    title: 'ગાય',
    body: `ગાય — આપણી ગૌ-માતા\n\nગાય ભારતીય સંસ્કૃતિ અને ધર્મ સાથે ઊંડી રીતે જોડાયેલ પ્રાણી છે. ગ્રામ્ય જીવનમાં ગાય અનિવાર્ય ભૂમિકા ભજવે છે.\n\nગાય ના ઉપયોગ:\n- દૂધ, ઘી, છાણ, ગૌ-મૂત્ર\n- ખેતીમાં ઉપયોગ\n- ઓષધ ઉત્પાદન\n\nઆ પ્રાણીની સંભાળ કરવી આપણી ફરજ છે.`,
    format: 'essay',
  },
};

const ContentDetailScreen = ({navigation, route}: any) => {
  const {categoryId, topicId, title} = route.params;
  const [content, setContent] = useState<any>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchBhashaContent(categoryId, topicId)
      .then(d => setContent(d || MOCK_CONTENT[topicId] || null))
      .catch(() => setContent(MOCK_CONTENT[topicId] || null))
      .finally(() => setLoading(false));
  }, [categoryId, topicId]);

  return (
    <View style={styles.flex}>
      <Header title={title} onBack={() => navigation.goBack()} />

      {loading ? (
        <ActivityIndicator style={styles.loader} size="large" color={Colors.primary} />
      ) : content ? (
        <ScrollView
          style={styles.scroll}
          contentContainerStyle={styles.content}>
          <View style={styles.card}>
            <Text style={styles.titleText}>{content.title || title}</Text>
            <View style={styles.divider} />
            <Text style={styles.body}>{content.body}</Text>
          </View>
        </ScrollView>
      ) : (
        <View style={styles.loader}>
          <Text style={styles.empty}>📝 સામગ્રી ઉપલ્બ્ધ નથી</Text>
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  flex: {flex: 1, backgroundColor: Colors.background},
  loader: {flex: 1, alignItems: 'center', justifyContent: 'center'},
  scroll: {flex: 1},
  content: {padding: Spacing.md, paddingBottom: 32},
  card: {
    backgroundColor: Colors.white,
    borderRadius: Radius.lg,
    padding: Spacing.lg,
    elevation: 1,
  },
  titleText: {
    fontSize: FontSize.xl,
    fontWeight: '700',
    color: Colors.primary,
    marginBottom: Spacing.sm,
  },
  divider: {height: 2, backgroundColor: Colors.primaryFaint, marginBottom: Spacing.md},
  body: {
    fontSize: FontSize.md,
    color: Colors.text,
    lineHeight: 26,
  },
  empty: {fontSize: FontSize.lg, color: Colors.textSecondary},
});

export default ContentDetailScreen;
