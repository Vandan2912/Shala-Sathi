import React from 'react';
import {View, Text, StyleSheet} from 'react-native';
import {Colors, FontSize, Spacing} from '../theme/colors';

interface Props {
  emoji?: string;
  message: string;
  sub?: string;
}

const EmptyState: React.FC<Props> = ({emoji = '📭', message, sub}) => (
  <View style={styles.container}>
    <Text style={styles.emoji}>{emoji}</Text>
    <Text style={styles.message}>{message}</Text>
    {sub ? <Text style={styles.sub}>{sub}</Text> : null}
  </View>
);

const styles = StyleSheet.create({
  container: {flex: 1, alignItems: 'center', justifyContent: 'center', padding: Spacing.xl},
  emoji: {fontSize: 48, marginBottom: Spacing.md},
  message: {fontSize: FontSize.lg, fontWeight: '600', color: Colors.text, textAlign: 'center'},
  sub: {fontSize: FontSize.sm, color: Colors.textSecondary, textAlign: 'center', marginTop: Spacing.sm},
});

export default EmptyState;
