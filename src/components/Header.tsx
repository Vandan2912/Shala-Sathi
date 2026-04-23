import React from 'react';
import {View, Text, TouchableOpacity, StyleSheet} from 'react-native';
import {StatusBar} from 'expo-status-bar';
import {Colors, FontSize, Spacing} from '../theme/colors';

interface Props {
  title: string;
  onBack?: () => void;
  rightIcon?: React.ReactNode;
}

const Header: React.FC<Props> = ({title, onBack, rightIcon}) => (
  <>
    <StatusBar style="light" backgroundColor={Colors.primary} />
    <View style={styles.container}>
      {onBack ? (
        <TouchableOpacity style={styles.backBtn} onPress={onBack} hitSlop={{top:10,bottom:10,left:10,right:10}}>
          <Text style={styles.backArrow}>‹</Text>
        </TouchableOpacity>
      ) : (
        <View style={styles.backBtn} />
      )}
      <Text style={styles.title} numberOfLines={1}>{title}</Text>
      <View style={styles.right}>{rightIcon ?? null}</View>
    </View>
  </>
);

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.primary,
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: Spacing.md,
    paddingVertical: Spacing.md,
    elevation: 4,
    shadowColor: Colors.shadow,
    shadowOffset: {width: 0, height: 2},
    shadowOpacity: 0.3,
    shadowRadius: 4,
  },
  backBtn: {width: 36, alignItems: 'center'},
  backArrow: {color: Colors.white, fontSize: 30, lineHeight: 32, marginTop: -2},
  title: {
    flex: 1,
    color: Colors.white,
    fontSize: FontSize.lg,
    fontWeight: '700',
    textAlign: 'center',
  },
  right: {width: 36, alignItems: 'center'},
});

export default Header;
