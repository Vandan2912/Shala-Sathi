import React from 'react';
import {TouchableOpacity, Text, StyleSheet, View} from 'react-native';
import {Colors, FontSize, Radius, Spacing} from '../theme/colors';

interface Props {
  standard: string;
  subtitle?: string;
  onPress: () => void;
  index?: number;
}

const CARD_COLORS = [
  Colors.primary,
  Colors.primaryLight,
  '#1976D2',
  '#0288D1',
  '#0277BD',
  '#01579B',
];

const StandardCard: React.FC<Props> = ({standard, subtitle, onPress, index = 0}) => {
  const bg = CARD_COLORS[index % CARD_COLORS.length];
  return (
    <TouchableOpacity
      style={[styles.card, {backgroundColor: bg}]}
      onPress={onPress}
      activeOpacity={0.85}>
      <Text style={styles.std}>{standard}</Text>
      {subtitle ? <Text style={styles.sub}>{subtitle}</Text> : null}
      <View style={styles.badge}>
        <Text style={styles.badgeText}>›</Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  card: {
    width: '47%',
    borderRadius: Radius.lg,
    padding: Spacing.md,
    margin: '1.5%',
    minHeight: 90,
    justifyContent: 'center',
    elevation: 3,
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.25,
    shadowRadius: 4,
  },
  std: {
    fontSize: FontSize.xxl,
    fontWeight: '800',
    color: Colors.white,
  },
  sub: {
    fontSize: FontSize.xs,
    color: 'rgba(255,255,255,0.85)',
    marginTop: 4,
  },
  badge: {
    position: 'absolute',
    right: 10,
    bottom: 10,
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: 'rgba(255,255,255,0.25)',
    alignItems: 'center',
    justifyContent: 'center',
  },
  badgeText: {color: Colors.white, fontSize: 16, lineHeight: 20},
});

export default StandardCard;
