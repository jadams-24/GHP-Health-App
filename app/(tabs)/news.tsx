import React from 'react';
import {
  View,
  Text,
  FlatList,
  TouchableOpacity,
  StyleSheet,
  Alert,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import * as Linking from 'expo-linking';
import Colors from '../../constants/colors';
import { NEWS_ARTICLES, NewsArticle } from '../../constants/news';
import GHPHeader from '../../components/GHPHeader';
import NewsCard from '../../components/NewsCard';

const NEWS_URL =
  'https://geneseehealthplan.org/category/healthcare-news/';

export default function NewsScreen() {
  const handleViewAll = async () => {
    try {
      await Linking.openURL(NEWS_URL);
    } catch {
      Alert.alert('Error', 'Could not open the link. Please try again later.');
    }
  };

  const renderArticle = ({ item }: { item: NewsArticle }) => (
    <NewsCard article={item} />
  );

  const renderFooter = () => (
    <TouchableOpacity
      style={styles.viewAllButton}
      onPress={handleViewAll}
      activeOpacity={0.8}
    >
      <Text style={styles.viewAllText}>View All News</Text>
    </TouchableOpacity>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <GHPHeader title="Healthcare News" />
      <FlatList
        data={NEWS_ARTICLES}
        renderItem={renderArticle}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListFooterComponent={renderFooter}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  list: {
    paddingBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  safe: {
    backgroundColor: Colors.background,
    flex: 1,
  },
  viewAllButton: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    borderRadius: 12,
    marginTop: 8,
    paddingVertical: 16,
  },
  viewAllText: {
    color: Colors.card,
    fontSize: 16,
    fontWeight: '700',
  },
});
