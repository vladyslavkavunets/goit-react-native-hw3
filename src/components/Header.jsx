import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { COLORS } from '../constants/theme';

export const Header = ({ userName }) => {
  return (
    <View style={styles.header}>
      <View>
        <Text style={styles.greeting}>Привіт 👋</Text>
        <Text style={styles.name}>{userName || 'Влад Кавунець'}</Text>
      </View>
      <Text style={styles.logo}>SkillBite</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingTop: 20,
    paddingBottom: 10,
    backgroundColor: COLORS.background,
    borderBottomWidth: 1,
    borderBottomColor: COLORS.border,
  },
  greeting: {
    fontSize: 14,
    color: COLORS.textSecondary,
  },
  name: {
    fontSize: 18,
    fontWeight: '700',
    color: COLORS.textMain,
  },
  logo: {
    fontSize: 20,
    fontWeight: '800',
    color: COLORS.primary,
  },
});