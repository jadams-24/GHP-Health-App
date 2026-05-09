import React, { useState, useCallback } from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  ActivityIndicator,
  StyleSheet,
  Alert,
} from 'react-native';
import { useLocalSearchParams, useRouter } from 'expo-router';
import { SafeAreaView, useSafeAreaInsets } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import YoutubePlayer from 'react-native-youtube-iframe';
import * as Linking from 'expo-linking';
import Colors, { MIN_TOUCH_TARGET } from '../../constants/colors';
import { getTopicById, VideoInfo } from '../../constants/topics';
import VideoCard from '../../components/VideoCard';
import TipCard from '../../components/TipCard';
import ProgramCard from '../../components/ProgramCard';
import SectionLabel from '../../components/SectionLabel';

export default function TopicScreen() {
  const { id } = useLocalSearchParams<{ id: string }>();
  const router = useRouter();
  const insets = useSafeAreaInsets();
  const topic = getTopicById(id ?? '');

  const [videoReady, setVideoReady] = useState(false);
  const [videoError, setVideoError] = useState(false);

  const onReady = useCallback(() => {
    setVideoReady(true);
  }, []);

  const onError = useCallback(() => {
    setVideoError(true);
  }, []);

  const openVideo = (video: VideoInfo) => {
    const url = `https://www.youtube.com/watch?v=${video.youtubeId}`;
    Linking.openURL(url).catch(() => {
      Alert.alert('Error', 'Could not open the video. Please try again later.');
    });
  };

  if (!topic) {
    return (
      <SafeAreaView style={styles.safe}>
        <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
          <TouchableOpacity
            onPress={() => router.back()}
            style={styles.backButton}
          >
            <Ionicons name="chevron-back" size={24} color={Colors.card} />
          </TouchableOpacity>
          <Text style={styles.headerTitle}>Not Found</Text>
        </View>
        <View style={styles.notFound}>
          <Text style={styles.notFoundText}>Topic not found.</Text>
        </View>
      </SafeAreaView>
    );
  }

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <View style={[styles.header, { paddingTop: insets.top + 8 }]}>
        <TouchableOpacity
          onPress={() => router.back()}
          style={styles.backButton}
        >
          <Ionicons name="chevron-back" size={24} color={Colors.card} />
        </TouchableOpacity>
        <Ionicons
          name={topic.icon as keyof typeof Ionicons.glyphMap}
          size={20}
          color={Colors.lightBlue}
          style={styles.headerIcon}
        />
        <Text style={styles.headerTitle} numberOfLines={1}>
          {topic.name}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <View style={styles.videoContainer}>
          {!videoReady && !videoError && (
            <View style={styles.videoLoading}>
              <ActivityIndicator size="large" color={Colors.blue} />
              <Text style={styles.loadingText}>Loading video...</Text>
            </View>
          )}
          {videoError ? (
            <View style={styles.videoLoading}>
              <Ionicons
                name="videocam-off"
                size={40}
                color={Colors.muted}
              />
              <Text style={styles.errorText}>
                Video unavailable. Please try again later.
              </Text>
            </View>
          ) : (
            <YoutubePlayer
              height={220}
              videoId={topic.featuredVideo.youtubeId}
              onReady={onReady}
              onError={onError}
            />
          )}
        </View>

        <View style={styles.videoInfo}>
          <Text style={styles.videoTitle}>
            {topic.featuredVideo.title}
          </Text>
          <View style={styles.videoMeta}>
            {topic.featuredVideo.channel && (
              <Text style={styles.channelText}>
                {topic.featuredVideo.channel}
              </Text>
            )}
            {topic.featuredVideo.duration && (
              <View style={styles.durationBadge}>
                <Ionicons name="time-outline" size={12} color={Colors.muted} />
                <Text style={styles.durationText}>
                  {topic.featuredVideo.duration}
                </Text>
              </View>
            )}
          </View>
        </View>

        <SectionLabel title="More Videos" />
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.videoRow}
        >
          {topic.moreVideos.map((video) => (
            <VideoCard
              key={video.youtubeId}
              video={video}
              onPress={() => openVideo(video)}
            />
          ))}
        </ScrollView>

        <SectionLabel title="Quick Tips" />
        <View style={styles.tipsContainer}>
          {topic.tips.map((tip, index) => (
            <TipCard key={index} tip={tip} index={index} />
          ))}
        </View>

        <SectionLabel title="GHP Program" />
        <View style={styles.programContainer}>
          <ProgramCard program={topic.program} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  backButton: {
    alignItems: 'center',
    height: MIN_TOUCH_TARGET,
    justifyContent: 'center',
    marginRight: 4,
    width: MIN_TOUCH_TARGET,
  },
  channelText: {
    color: Colors.muted,
    fontSize: 14,
  },
  content: {
    paddingBottom: 32,
  },
  durationBadge: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 4,
  },
  durationText: {
    color: Colors.muted,
    fontSize: 13,
  },
  errorText: {
    color: Colors.muted,
    fontSize: 16,
    marginTop: 8,
    textAlign: 'center',
  },
  header: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    flexDirection: 'row',
    paddingBottom: 14,
    paddingHorizontal: 8,
  },
  headerIcon: {
    marginRight: 8,
  },
  headerTitle: {
    color: Colors.card,
    flex: 1,
    fontSize: 18,
    fontWeight: '700',
  },
  loadingText: {
    color: Colors.muted,
    fontSize: 14,
    marginTop: 8,
  },
  notFound: {
    alignItems: 'center',
    flex: 1,
    justifyContent: 'center',
  },
  notFoundText: {
    color: Colors.muted,
    fontSize: 18,
  },
  programContainer: {
    marginHorizontal: 16,
  },
  safe: {
    backgroundColor: Colors.background,
    flex: 1,
  },
  tipsContainer: {
    paddingHorizontal: 16,
  },
  videoContainer: {
    backgroundColor: '#000',
    minHeight: 220,
  },
  videoInfo: {
    paddingHorizontal: 16,
    paddingTop: 12,
  },
  videoLoading: {
    alignItems: 'center',
    height: 220,
    justifyContent: 'center',
  },
  videoMeta: {
    alignItems: 'center',
    flexDirection: 'row',
    gap: 12,
    marginTop: 4,
  },
  videoRow: {
    paddingHorizontal: 16,
    paddingBottom: 8,
  },
  videoTitle: {
    color: Colors.text,
    fontSize: 18,
    fontWeight: '700',
  },
});
