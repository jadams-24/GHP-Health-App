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
import { EVENTS, HealthEvent } from '../../constants/events';
import GHPHeader from '../../components/GHPHeader';
import EventCard from '../../components/EventCard';

const CALENDAR_URL =
  'https://geneseehealthplan.org/outreach/calendar/';

export default function EventsScreen() {
  const handleViewCalendar = async () => {
    try {
      await Linking.openURL(CALENDAR_URL);
    } catch {
      Alert.alert('Error', 'Could not open the calendar. Please try again later.');
    }
  };

  const renderEvent = ({ item }: { item: HealthEvent }) => (
    <EventCard event={item} />
  );

  const renderFooter = () => (
    <TouchableOpacity
      style={styles.calendarButton}
      onPress={handleViewCalendar}
      activeOpacity={0.8}
    >
      <Text style={styles.calendarButtonText}>View Full Calendar</Text>
    </TouchableOpacity>
  );

  const renderEmpty = () => (
    <View style={styles.empty}>
      <Text style={styles.emptyText}>No upcoming events at this time.</Text>
    </View>
  );

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <GHPHeader title="Upcoming Events" />
      <FlatList
        data={EVENTS}
        renderItem={renderEvent}
        keyExtractor={(item) => item.id}
        contentContainerStyle={styles.list}
        ListFooterComponent={renderFooter}
        ListEmptyComponent={renderEmpty}
        showsVerticalScrollIndicator={false}
      />
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  calendarButton: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    borderRadius: 12,
    marginHorizontal: 16,
    marginTop: 8,
    paddingVertical: 16,
  },
  calendarButtonText: {
    color: Colors.card,
    fontSize: 16,
    fontWeight: '700',
  },
  empty: {
    alignItems: 'center',
    paddingVertical: 40,
  },
  emptyText: {
    color: Colors.muted,
    fontSize: 16,
  },
  list: {
    paddingBottom: 20,
    paddingHorizontal: 16,
    paddingTop: 16,
  },
  safe: {
    backgroundColor: Colors.background,
    flex: 1,
  },
});
