import React from 'react';
import {
  View,
  Text,
  ScrollView,
  TouchableOpacity,
  StyleSheet,
  Alert,
  Platform,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import * as Linking from 'expo-linking';
import Colors, { MIN_TOUCH_TARGET } from '../../constants/colors';
import GHPHeader from '../../components/GHPHeader';

const PHONE_NUMBER = '1-844-232-7740';
const ADDRESS = '2171 S Linden Rd\nFlint, MI 48532';
const MAPS_URL =
  'https://maps.google.com/?q=2171+S+Linden+Rd+Flint+MI+48532';
const GET_COVERED_URL = 'https://geneseehealthplan.org/coverage/';
const APPOINTMENT_URL =
  'https://geneseehealthplan.org/about-us/requestappointment/';
const FIND_DOCTOR_URL =
  'https://geneseehealthplan.org/coverage/genesee-health-plan/find-a-doctor/';

function openLink(url: string) {
  Linking.openURL(url).catch(() => {
    Alert.alert('Error', 'Could not open the link. Please try again later.');
  });
}

interface ActionButtonProps {
  icon: keyof typeof Ionicons.glyphMap;
  label: string;
  url: string;
}

function ActionButton({ icon, label, url }: ActionButtonProps) {
  return (
    <TouchableOpacity
      style={styles.actionButton}
      onPress={() => openLink(url)}
      activeOpacity={0.7}
    >
      <Ionicons name={icon} size={22} color={Colors.navy} />
      <Text style={styles.actionText}>{label}</Text>
      <Ionicons name="chevron-forward" size={18} color={Colors.muted} />
    </TouchableOpacity>
  );
}

export default function ContactScreen() {
  const handleCall = () => {
    openLink('tel:18442327740');
  };

  const handleOpenMaps = () => {
    const mapsUrl =
      Platform.OS === 'ios'
        ? 'maps:?q=2171+S+Linden+Rd+Flint+MI+48532'
        : MAPS_URL;
    openLink(mapsUrl);
  };

  return (
    <SafeAreaView style={styles.safe} edges={['bottom']}>
      <GHPHeader title="Contact GHP" />
      <ScrollView
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        <TouchableOpacity
          style={styles.phoneButton}
          onPress={handleCall}
          activeOpacity={0.8}
        >
          <Ionicons name="call" size={24} color={Colors.card} />
          <Text style={styles.phoneText}>{PHONE_NUMBER}</Text>
        </TouchableOpacity>

        <View style={styles.infoCard}>
          <Ionicons
            name="location"
            size={22}
            color={Colors.blue}
            style={styles.infoIcon}
          />
          <View>
            <Text style={styles.infoLabel}>Address</Text>
            <Text style={styles.infoValue}>{ADDRESS}</Text>
          </View>
        </View>

        <View style={styles.infoCard}>
          <Ionicons
            name="time"
            size={22}
            color={Colors.blue}
            style={styles.infoIcon}
          />
          <View>
            <Text style={styles.infoLabel}>Office Hours</Text>
            <Text style={styles.infoValue}>Monday - Friday</Text>
            <Text style={styles.infoValue}>8:00 AM - 5:00 PM</Text>
            <Text style={styles.infoMuted}>Saturday - Sunday: Closed</Text>
          </View>
        </View>

        <View style={styles.actionsSection}>
          <ActionButton
            icon="shield-checkmark"
            label="Get Covered"
            url={GET_COVERED_URL}
          />
          <ActionButton
            icon="calendar"
            label="Request an Appointment"
            url={APPOINTMENT_URL}
          />
          <ActionButton
            icon="search"
            label="Find a Doctor"
            url={FIND_DOCTOR_URL}
          />
        </View>

        <TouchableOpacity
          style={styles.mapPlaceholder}
          onPress={handleOpenMaps}
          activeOpacity={0.7}
        >
          <Ionicons name="map" size={40} color={Colors.muted} />
          <Text style={styles.mapLabel}>2171 S Linden Rd, Flint, MI</Text>
          <View style={styles.mapButton}>
            <Ionicons name="navigate" size={16} color={Colors.card} />
            <Text style={styles.mapButtonText}>Open in Maps</Text>
          </View>
        </TouchableOpacity>
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  actionButton: {
    alignItems: 'center',
    backgroundColor: Colors.lightBlue,
    borderRadius: 12,
    flexDirection: 'row',
    gap: 12,
    marginBottom: 10,
    minHeight: MIN_TOUCH_TARGET,
    paddingHorizontal: 16,
    paddingVertical: 16,
  },
  actionText: {
    color: Colors.navy,
    flex: 1,
    fontSize: 16,
    fontWeight: '600',
  },
  actionsSection: {
    marginTop: 8,
  },
  content: {
    padding: 16,
    paddingBottom: 32,
  },
  infoCard: {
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
  infoIcon: {
    marginRight: 14,
    marginTop: 2,
  },
  infoLabel: {
    color: Colors.muted,
    fontSize: 13,
    fontWeight: '600',
    marginBottom: 4,
    textTransform: 'uppercase',
  },
  infoMuted: {
    color: Colors.muted,
    fontSize: 16,
    marginTop: 2,
  },
  infoValue: {
    color: Colors.text,
    fontSize: 16,
    lineHeight: 22,
  },
  mapButton: {
    alignItems: 'center',
    backgroundColor: Colors.blue,
    borderRadius: 20,
    flexDirection: 'row',
    gap: 6,
    marginTop: 12,
    paddingHorizontal: 20,
    paddingVertical: 10,
  },
  mapButtonText: {
    color: Colors.card,
    fontSize: 15,
    fontWeight: '600',
  },
  mapLabel: {
    color: Colors.muted,
    fontSize: 14,
    marginTop: 8,
  },
  mapPlaceholder: {
    alignItems: 'center',
    backgroundColor: Colors.lightBlue,
    borderRadius: 12,
    marginTop: 12,
    paddingVertical: 32,
  },
  phoneButton: {
    alignItems: 'center',
    backgroundColor: Colors.navy,
    borderRadius: 14,
    flexDirection: 'row',
    gap: 12,
    justifyContent: 'center',
    marginBottom: 16,
    minHeight: 64,
    paddingVertical: 18,
  },
  phoneText: {
    color: Colors.card,
    fontSize: 22,
    fontWeight: '800',
  },
  safe: {
    backgroundColor: Colors.background,
    flex: 1,
  },
});
