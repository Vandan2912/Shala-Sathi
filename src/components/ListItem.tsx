import React from 'react';
import {TouchableOpacity, Text, View, StyleSheet} from 'react-native';
import {Colors, FontSize, Spacing, Radius} from '../theme/colors';

interface Props {
  title: string;
  subtitle?: string;
  onPress: () => void;
  right?: React.ReactNode;
  icon?: string;
}

const ListItem: React.FC<Props> = ({title, subtitle, onPress, right, icon}) => (
  <TouchableOpacity style={styles.container} onPress={onPress} activeOpacity={0.7}>
    {icon ? (
      <View style={styles.iconBox}>
        <Text style={styles.iconText}>{icon}</Text>
      </View>
    ) : null}
    <View style={styles.text}>
      <Text style={styles.title} numberOfLines={2}>{title}</Text>
      {subtitle ? <Text style={styles.subtitle} numberOfLines={1}>{subtitle}</Text> : null}
    </View>
    {right ?? <Text style={styles.chevron}>›</Text>}
  </TouchableOpacity>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.surface,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    marginHorizontal: Spacing.md,
    marginVertical: 4,
    borderRadius: Radius.md,
    elevation: 1,
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 1},
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  iconBox: {
    width: 40,
    height: 40,
    borderRadius: Radius.sm,
    backgroundColor: Colors.primaryFaint,
    alignItems: 'center',
    justifyContent: 'center',
    marginRight: Spacing.sm,
  },
  iconText: {fontSize: 20},
  text: {flex: 1},
  title: {fontSize: FontSize.md, fontWeight: '600', color: Colors.text},
  subtitle: {fontSize: FontSize.sm, color: Colors.textSecondary, marginTop: 2},
  chevron: {fontSize: 22, color: Colors.textMuted, marginLeft: Spacing.sm},
});

export default ListItem;
