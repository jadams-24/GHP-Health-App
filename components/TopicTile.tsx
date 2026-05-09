import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors, { MIN_TOUCH_TARGET } from '../constants/colors';
import { Topic } from '../constants/topics';

interface TopicTileProps {
  topic: Topic;
  onPress: () => void;
}

export default function TopicTile({ topic, onPress }: TopicTileProps) {
  const videoCount = 1 + topic.moreVideos.length;

  return (
    <TouchableOpacity
      style={[styles.tile, { backgroundColor: topic.tileColor }]}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.iconCircle}>
        <Ionicons
          name={topic.icon as keyof typeof Ionicons.glyphMap}
          size={24}
          color={Colors.navy}
        />
      </View>
      <Text style={styles.name} numberOfLines={2}>
        {topic.name}
      </Text>
      <Text style={styles.meta}>
        {videoCount} videos &bull; tips
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  iconCircle: {
    alignItems: 'center',
    backgroundColor: 'rgba(255,255,255,0.7)',
    borderRadius: 24,
    height: 48,
    justifyContent: 'center',
    marginBottom: 10,
    width: 48,
  },
  meta: {
    color: Colors.muted,
    fontSize: 13,
    marginTop: 2,
  },
  name: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: '700',
  },
  tile: {
    alignItems: 'center',
    borderRadius: 16,
    elevation: 3,
    flex: 1,
    margin: 6,
    minHeight: MIN_TOUCH_TARGET,
    minWidth: MIN_TOUCH_TARGET,
    paddingHorizontal: 8,
    paddingVertical: 18,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 2 },
    shadowOpacity: 0.08,
    shadowRadius: 8,
  },
});
