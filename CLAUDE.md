# GHP Health Education App — Claude Instructions

## Project
React Native (Expo) mobile app for Genesee Health Plan. iOS and Android.
Educational only. No login. No PHI. No user data stored.

## Stack
- Framework: React Native with Expo (managed workflow)
- Navigation: Expo Router (file-based routing)
- Video: expo-av or react-native-youtube-iframe for YouTube embeds
- Icons: @expo/vector-icons
- Fonts: System fonts only (no custom fonts)

## Brand Colors
- Navy: #1B3A6B (headers, nav bar, primary buttons)
- Blue: #2E5FA3 (section titles, links)
- Light Blue: #D8E8F5 (card backgrounds, accents)
- Background: #F5F5F7
- Card: #FFFFFF
- Text: #333333
- Muted: #888888

## Architecture
- app/ — Expo Router screens (file-based)
- app/(tabs)/ — bottom tab screens: index, events, news, contact
- app/topic/[id].tsx — dynamic topic hub screen
- components/ — reusable UI components
- constants/topics.ts — all health topic data (videos, tips, programs)
- constants/colors.ts — brand color tokens

## Rules
- Never use class components — functional + hooks only
- Always use StyleSheet.create() for styles, never inline style objects
- Keep all content data in constants/topics.ts — no hardcoded strings in screens
- Every screen must work on both iOS and Android
- Minimum touch target size: 44x44
- Always handle loading and error states for video components
- Use FlatList or SectionList for any list longer than 5 items
- No third-party UI libraries — build all components from scratch using brand colors
