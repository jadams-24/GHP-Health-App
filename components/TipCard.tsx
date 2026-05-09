import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import Colors from '../constants/colors';

interface TipCardProps {
  tip: string;
  index: number;
}

export default function TipCard({ tip, index }: TipCardProps) {
  return (
    <View style={styles.card}>
      <View style={styles.badge}>
        <Text style={styles.badgeText}>{index + 1}</Text>
      </View>
      <Text style={styles.tip}>{tip}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  badge: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    borderRadius: 14,
    height: 28,
    justifyContent: 'center',
    marginRight: 12,
    minWidth: 28,
    width: 28,
  },
  badgeText: {
    color: Colors.card,
    fontSize: 14,
    fontWeight: '700',
  },
  card: {
    alignItems: 'center',
    backgroundColor: Colors.lightBlue,
    borderRadius: 12,
    flexDirection: 'row',
    marginBottom: 8,
    padding: 14,
  },
  tip: {
    color: Colors.text,
    flex: 1,
    fontSize: 16,
    lineHeight: 22,
  },
});
