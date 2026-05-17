import React from 'react';
import { FlatList, Text, StyleSheet, TouchableOpacity } from 'react-native';
import { COLORS } from '../constants/theme';

const CATEGORIES = ['Усі', 'IT', 'Мови', 'Фінанси', 'Дизайн', 'Маркетинг'];

export const CategoryList = () => {
  return (
    <FlatList
      data={CATEGORIES}
      horizontal
      showsHorizontalScrollIndicator={false}
      keyExtractor={(item) => item}
      contentContainerStyle={styles.listContainer}
      renderItem={({ item, index }) => (
        <TouchableOpacity style={[styles.badge, index === 1 && styles.activeBadge]}>
          <Text style={[styles.badgeText, index === 1 && styles.activeBadgeText]}>{item}</Text>
        </TouchableOpacity>
      )}
    />
  );
};

const styles = StyleSheet.create({
  listContainer: {
    paddingLeft: 16,
    paddingVertical: 8,
  },
  badge: {
    backgroundColor: COLORS.lightGray,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 20,
    marginRight: 10,
  },
  activeBadge: {
    backgroundColor: COLORS.primary,
  },
  badgeText: {
    color: COLORS.textMain,
    fontWeight: '600',
  },
  activeBadgeText: {
    color: '#FFFFFF',
  },
});