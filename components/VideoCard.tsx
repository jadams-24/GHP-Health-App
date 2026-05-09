import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors, { MIN_TOUCH_TARGET } from '../constants/colors';
import { VideoInfo } from '../constants/topics';

interface VideoCardProps {
  video: VideoInfo;
  onPress: () => void;
}

export default function VideoCard({ video, onPress }: VideoCardProps) {
  return (
    <TouchableOpacity
      style={styles.card}
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.thumbnail}>
        <Ionicons name="play-circle" size={36} color={Colors.card} />
      </View>
      <Text style={styles.title} numberOfLines={2}>
        {video.title}
      </Text>
    </TouchableOpacity>
  );
}

const styles = StyleSheet.create({
  card: {
    marginRight: 12,
    minHeight: MIN_TOUCH_TARGET,
    width: 160,
  },
  thumbnail: {
    alignItems: 'center',
    backgroundColor: Colors.blue,
    borderRadius: 12,
    height: 96,
    justifyContent: 'center',
  },
  title: {
    color: Colors.text,
    fontSize: 14,
    fontWeight: '600',
    marginTop: 6,
  },
});
