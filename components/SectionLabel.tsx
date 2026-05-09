import React from 'react';
import { Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';

interface SectionLabelProps {
  title: string;
}

export default function SectionLabel({ title }: SectionLabelProps) {
  return <Text style={styles.label}>{title.toUpperCase()}</Text>;
}

const styles = StyleSheet.create({
  label: {
    color: Colors.muted,
    fontSize: 13,
    fontWeight: '700',
    letterSpacing: 1,
    marginBottom: 8,
    marginTop: 12,
    paddingHorizontal: 16,
  },
});
