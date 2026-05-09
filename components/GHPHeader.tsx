import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';
import Colors from '../constants/colors';

interface GHPHeaderProps {
  title: string;
}

export default function GHPHeader({ title }: GHPHeaderProps) {
  const insets = useSafeAreaInsets();

  return (
    <View style={[styles.container, { paddingTop: insets.top + 12 }]}>
      <Text style={styles.title}>{title}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    backgroundColor: Colors.navy,
    paddingBottom: 14,
    paddingHorizontal: 20,
  },
  title: {
    color: Colors.card,
    fontSize: 20,
    fontWeight: '700',
  },
});
