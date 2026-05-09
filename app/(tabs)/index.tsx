import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../../constants/colors';
import { TOPICS, Topic } from '../../constants/topics';
import TopicTile from '../../components/TopicTile';
import SectionLabel from '../../components/SectionLabel';

function HomeBanner({ onPress }: { onPress: () => void }) {
  return (
    <TouchableOpacity
      style={styles.banner}
      onPress={onPress}
      activeOpacity={0.85}
    >
      <View style={styles.bannerBadge}>
        <Text style={styles.bannerBadgeText}>FEATURED</Text>
      </View>
      <Text style={styles.bannerTitle}>Know Your Numbers</Text>
      <Text style={styles.bannerSubtitle}>
        Learn about blood pressure, cholesterol, and the numbers that matter for
        your health.
      </Text>
      <View style={styles.bannerButton}>
        <Text style={styles.bannerButtonText}>Explore</Text>
        <Ionicons name="arrow-forward" size={16} color={Colors.navy} />
      </View>
    </TouchableOpacity>
  );
}

function HomeHeader() {
  return (
    <View style={styles.headerBar}>
      <View style={styles.headerBadge}>
        <Text style={styles.headerBadgeText}>GHP</Text>
      </View>
      <View>
        <Text style={styles.headerTitle}>Genesee Health Plan</Text>
        <Text style={styles.headerSubtitle}>Member Health Education</Text>
      </View>
    </View>
  );
}

export default function HomeScreen() {
  const router = useRouter();

  const handleTopicPress = (topic: Topic) => {
    router.push({ pathname: '/topic/[id]', params: { id: topic.id } });
  };

  const renderHeader = () => (
    <View>
      <HomeBanner onPress={() => handleTopicPress(TOPICS[0])} />
      <SectionLabel title="Health Topics" />
    </View>
  );

  const renderTile = ({ item }: { item: Topic }) => (
    <TopicTile topic={item} onPress={() => handleTopicPress(item)} />
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <HomeHeader />
      <FlatList
        data={TOPICS}
        renderItem={renderTile}
        keyExtractor={(item) => item.id}
        numColumns={2}
        columnWrapperStyle={styles.row}
        ListHeaderComponent={renderHeader}
        contentContainerStyle={styles.list}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  banner: {
    backgroundColor: Colors.navy,
    borderRadius: 16,
    marginHorizontal: 16,
    marginTop: 16,
    overflow: 'hidden',
    padding: 24,
  },
  bannerBadge: {
    alignSelf: 'flex-start',
    backgroundColor: 'rgba(216,232,245,0.25)',
    borderRadius: 8,
    marginBottom: 12,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  bannerBadgeText: {
    color: Colors.lightBlue,
    fontSize: 12,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  bannerButton: {
    alignItems: 'center',
    alignSelf: 'flex-start',
    backgroundColor: Colors.card,
    borderRadius: 20,
    flexDirection: 'row',
    gap: 6,
    marginTop: 16,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  bannerButtonText: {
    color: Colors.navy,
    fontSize: 15,
    fontWeight: '700',
  },
  bannerSubtitle: {
    color: 'rgba(255,255,255,0.9)',
    fontSize: 16,
    lineHeight: 22,
  },
  bannerTitle: {
    color: Colors.card,
    fontSize: 22,
    fontWeight: '800',
    marginBottom: 6,
  },
  headerBadge: {
    alignItems: 'center',
    backgroundColor: Colors.blue,
    borderRadius: 8,
    height: 36,
    justifyContent: 'center',
    marginRight: 12,
    width: 36,
  },
  headerBadgeText: {
    color: Colors.card,
    fontSize: 12,
    fontWeight: '800',
  },
  headerBar: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    flexDirection: 'row',
    paddingBottom: 14,
    paddingHorizontal: 20,
    paddingTop: 50,
  },
  headerSubtitle: {
    color: Colors.lightBlue,
    fontSize: 12,
  },
  headerTitle: {
    color: Colors.card,
    fontSize: 18,
    fontWeight: '700',
  },
  list: {
    paddingBottom: 20,
  },
  row: {
    paddingHorizontal: 10,
  },
  safe: {
    backgroundColor: Colors.background,
    flex: 1,
  },
});
