import React from 'react';
import { View, Text, StyleSheet } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import Colors from '../constants/colors';
import { HealthEvent } from '../constants/events';

interface EventCardProps {
  event: HealthEvent;
}

function formatEventDate(dateStr: string) {
  const date = new Date(dateStr + 'T00:00:00');
  const month = date
    .toLocaleString('en-US', { month: 'short' })
    .toUpperCase();
  const day = date.getDate();
  return { month, day };
}

export default function EventCard({ event }: EventCardProps) {
  const { month, day } = formatEventDate(event.date);

  return (
    <View style={styles.card}>
      <View style={styles.dateBadge}>
        <Text style={styles.dateMonth}>{month}</Text>
        <Text style={styles.dateDay}>{day}</Text>
      </View>
      <View style={styles.content}>
        <Text style={styles.title}>{event.title}</Text>
        <View style={styles.locationRow}>
          <Ionicons
            name="location-outline"
            size={14}
            color={Colors.muted}
            style={styles.locationIcon}
          />
          <Text style={styles.location} numberOfLines={1}>
            {event.location}
          </Text>
        </View>
        <Text style={styles.description} numberOfLines={3}>
          {event.description}
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  card: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    elevation: 2,
    flexDirection: 'row',
    marginBottom: 12,
    padding: 16,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.06,
    shadowRadius: 4,
  },
  content: {
    flex: 1,
    marginLeft: 14,
  },
  dateBadge: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    borderRadius: 10,
    height: 56,
    justifyContent: 'center',
    width: 52,
  },
  dateDay: {
    color: Colors.card,
    fontSize: 20,
    fontWeight: '800',
    lineHeight: 22,
  },
  dateMonth: {
    color: Colors.lightBlue,
    fontSize: 11,
    fontWeight: '700',
    letterSpacing: 0.5,
  },
  description: {
    color: Colors.text,
    fontSize: 15,
    lineHeight: 20,
    marginTop: 4,
  },
  location: {
    color: Colors.muted,
    flex: 1,
    fontSize: 14,
  },
  locationIcon: {
    marginRight: 4,
    marginTop: 1,
  },
  locationRow: {
    alignItems: 'center',
    flexDirection: 'row',
    marginTop: 4,
  },
  title: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: '700',
  },
});
