import React from 'react';
import { View, Text, TouchableOpacity, StyleSheet, Alert } from 'react-native';
import * as Linking from 'expo-linking';
import Colors, { MIN_TOUCH_TARGET } from '../constants/colors';
import { NewsArticle } from '../constants/news';

interface NewsCardProps {
  article: NewsArticle;
}

function formatNewsDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00');
  return date.toLocaleDateString('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
  });
}

export default function NewsCard({ article }: NewsCardProps) {
  const handleReadMore = async () => {
    try {
      await Linking.openURL(article.url);
    } catch {
      Alert.alert('Error', 'Could not open the link. Please try again later.');
    }
  };

  return (
    <View style={styles.card}>
      <View style={styles.categoryPill}>
        <Text style={styles.categoryText}>{article.category.toUpperCase()}</Text>
      </View>
      <Text style={styles.headline}>{article.headline}</Text>
      <Text style={styles.excerpt} numberOfLines={2}>
        {article.excerpt}
      </Text>
      <View style={styles.bottomRow}>
        <Text style={styles.date}>{formatNewsDate(article.date)}</Text>
        <TouchableOpacity
          onPress={handleReadMore}
          hitSlop={{ top: 8, bottom: 8, left: 8, right: 8 }}
          style={styles.readMore}
        >
          <Text style={styles.readMoreText}>Read More →</Text>
        </TouchableOpacity>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  bottomRow: {
    alignItems: 'center',
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginTop: 10,
  },
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    elevation: 2,
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  categoryPill: {
    alignSelf: 'flex-start',
    backgroundColor: Colors.lightBlue,
    borderRadius: 8,
    marginBottom: 8,
    paddingHorizontal: 10,
    paddingVertical: 4,
  },
  categoryText: {
    color: Colors.blue,
    fontSize: 12,
    fontWeight: '700',
  },
  date: {
    color: Colors.muted,
    fontSize: 14,
  },
  excerpt: {
    color: Colors.muted,
    fontSize: 15,
    lineHeight: 20,
  },
  headline: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: '700',
    marginBottom: 6,
  },
  readMore: {
    minHeight: MIN_TOUCH_TARGET,
    justifyContent: 'center',
  },
  readMoreText: {
    color: Colors.blue,
    fontSize: 15,
    fontWeight: '600',
  },
});
