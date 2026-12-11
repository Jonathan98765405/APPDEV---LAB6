import React from 'react';
import {
  Image,
  ScrollView,
  StatusBar,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

const HOBBIES = [
  'Reading tech blogs and sci-fi novels',
  'Building mobile apps with React Native and Expo',
  'Playing basketball on weekends',
  'Gaming and exploring indie puzzle games',
  'Cooking quick and healthy meals',
  'UI/UX sketching and wireframing',
];

const PHOTO_ALBUM = [
  {
    url: 'https://picsum.photos/id/0/400/300',
    caption: 'My study & coding desk',
  },
  {
    url: 'https://picsum.photos/id/1/400/300',
    caption: 'Working on a mobile app',
  },
  {
    url: 'https://picsum.photos/id/431/400/300',
    caption: 'Coffee break at the cafe',
  },
  {
    url: 'https://picsum.photos/id/15/400/300',
    caption: 'Weekend nature trip',
  },
];

export default function App() {
  return (
    <SafeAreaView style={styles.safeArea} edges={['top', 'bottom', 'left', 'right']}>
      <StatusBar barStyle="light-content" backgroundColor="#1E293B" />

      <View style={styles.container}>
        {/* Header: Circular local profile picture, name, and course */}
        <View style={styles.header}>
          <Image
            source={require('./assets/profile.png')}
            style={styles.avatar}
            resizeMode="cover"
          />
          <Text style={styles.name}>Jonathan Coja</Text>
          <Text style={styles.course}>BS Information Technology</Text>
        </View>

        {/* Body: Scrollable long bio, hobbies list, and online image */}
        <ScrollView
          style={styles.body}
          contentContainerStyle={styles.bodyContent}
          showsVerticalScrollIndicator={true}
        >
          <View style={styles.card}>
            <Text style={styles.sectionTitle}>About Me</Text>
            <Text style={styles.bioText}>
              Hi! I am a second-year Information Technology student who loves
              building mobile applications and learning new development tools.
              I enjoy turning ideas into clean, responsive interfaces that feel
              great on both Android and iOS devices.
            </Text>
            <Text style={styles.bioText}>
              Currently, I am exploring React Native and Expo to understand how
              native layout components, Flexbox, and stylesheets work together.
              Outside of coding, I like collaborating with classmates on
              capstone prototypes and discovering better ways to organize user
              interfaces.
            </Text>
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Hobbies & Interests</Text>
            {HOBBIES.map((hobby, index) => (
              <View key={index} style={styles.hobbyRow}>
                <Text style={styles.bullet}>•</Text>
                <Text style={styles.hobbyText}>{hobby}</Text>
              </View>
            ))}
          </View>

          <View style={styles.card}>
            <Text style={styles.sectionTitle}>Photo Album</Text>
            <View style={styles.albumGrid}>
              {PHOTO_ALBUM.map((photo, index) => (
                <View key={index} style={styles.albumItem}>
                  <Image
                    source={{ uri: photo.url }}
                    style={styles.albumImage}
                    resizeMode="cover"
                  />
                  <Text style={styles.albumCaption}>{photo.caption}</Text>
                </View>
              ))}
            </View>
          </View>
        </ScrollView>

        {/* Footer: Stays pinned at the bottom of the screen */}
        <View style={styles.footer}>
          <Text style={styles.footerText}>© 2026 Jonathan Coja • Lab 6</Text>
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safeArea: {
    flex: 1,
    backgroundColor: '#1E293B',
  },
  container: {
    flex: 1,
    flexDirection: 'column',
    justifyContent: 'space-between',
    backgroundColor: '#F1F5F9',
  },
  header: {
    backgroundColor: '#1E293B',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 22,
    paddingHorizontal: 16,
  },
  avatar: {
    width: 96,
    height: 96,
    borderRadius: 48,
    borderWidth: 3,
    borderColor: '#E2E8F0',
    marginBottom: 12,
    backgroundColor: '#334155',
  },
  name: {
    fontSize: 22,
    fontWeight: '700',
    color: '#FFFFFF',
    marginBottom: 4,
  },
  course: {
    fontSize: 14,
    fontWeight: '500',
    color: '#CBD5E1',
  },
  body: {
    flex: 1,
  },
  bodyContent: {
    padding: 16,
    paddingBottom: 24,
  },
  card: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 16,
    marginBottom: 14,
    borderWidth: 1,
    borderColor: '#E2E8F0',
  },
  sectionTitle: {
    fontSize: 16,
    fontWeight: '700',
    color: '#0F172A',
    marginBottom: 8,
  },
  bioText: {
    fontSize: 14,
    lineHeight: 21,
    color: '#334155',
    marginBottom: 8,
  },
  hobbyRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    marginBottom: 6,
  },
  bullet: {
    fontSize: 15,
    fontWeight: '700',
    color: '#2563EB',
    marginRight: 8,
  },
  hobbyText: {
    flex: 1,
    fontSize: 14,
    lineHeight: 20,
    color: '#334155',
  },
  albumGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  albumItem: {
    width: '48%',
    marginBottom: 12,
  },
  albumImage: {
    width: '100%',
    height: 110,
    borderRadius: 10,
    backgroundColor: '#E2E8F0',
    marginBottom: 6,
  },
  albumCaption: {
    fontSize: 12,
    fontWeight: '500',
    color: '#475569',
    textAlign: 'center',
  },
  footer: {
    backgroundColor: '#1E293B',
    paddingVertical: 14,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
  },
  footerText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#CBD5E1',
  },
});
