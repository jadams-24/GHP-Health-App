import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import Colors, { MIN_TOUCH_TARGET } from '../constants/colors';
import { ProgramInfo } from '../constants/topics';

interface ProgramCardProps {
  program: ProgramInfo;
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const handlePress = async () => {
    try {
      await Linking.openURL(program.url);
    } catch {
      Alert.alert('Error', 'Could not open the link. Please try again later.');
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.badgeRow}>
        <Ionicons
          name={program.badge as keyof typeof Ionicons.glyphMap}
          size={22}
          color={Colors.blue}
        />
      </View>
      <Text style={styles.title}>{program.title}</Text>
      <Text style={styles.description}>{program.description}</Text>
      <TouchableOpacity
        style={styles.link}
        onPress={handlePress}
        hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
      >
        <Text style={styles.linkText}>Learn More →</Text>
      </TouchableOpacity>
    </View>
  );
}

const styles = StyleSheet.create({
  badgeRow: {
    marginBottom: 8,
  },
  card: {
    backgroundColor: Colors.card,
    borderLeftColor: Colors.blue,
    borderLeftWidth: 4,
    borderRadius: 12,
    elevation: 2,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  description: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 22,
    marginBottom: 12,
  },
  link: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
  },
  linkText: {
    color: Colors.blue,
    fontSize: 16,
    fontWeight: '600',
  },
  title: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
    marginBottom: 6,
  },
});
