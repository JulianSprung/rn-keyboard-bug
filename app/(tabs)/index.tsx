import { Image } from 'expo-image';
import { Platform, StyleSheet, Pressable } from 'react-native';

import { HelloWave } from '@/components/hello-wave';
import ParallaxScrollView from '@/components/parallax-scroll-view';
import { ThemedText } from '@/components/themed-text';
import { ThemedView } from '@/components/themed-view';
import { Link, useRouter } from 'expo-router';

export default function HomeScreen() {
  const router = useRouter();

  return (
    <ParallaxScrollView
      headerBackgroundColor={{ light: '#A1CEDC', dark: '#1D3D47' }}
      headerImage={
        <Image
          source={require('@/assets/images/partial-react-logo.png')}
          style={styles.reactLogo}
        />
      }>
      <ThemedView style={styles.titleContainer}>
        <ThemedText type="title">Keyboard Bug Demo</ThemedText>
        <HelloWave />
      </ThemedView>

      {/* Primary CTA for keyboard bug */}
      <ThemedView style={styles.bugDemoContainer}>
        <ThemedText type="subtitle">🐛 Keyboard Toolbar Bug</ThemedText>
        <ThemedText style={styles.bugDescription}>
          This demo reproduces a bug with the keyboard toolbar positioning in a quick capture edit screen.
          The toolbar should stay above the keyboard when it appears.
        </ThemedText>
        <Pressable
          style={styles.primaryButton}
          onPress={() => router.push('/quick-capture-edit')}>
          <ThemedText style={styles.primaryButtonText}>
            Open Quick Capture Edit
          </ThemedText>
        </Pressable>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <ThemedText type="subtitle">Things to investigate:</ThemedText>
        <ThemedText>
          1. Does the toolbar stay visible above the keyboard?{'\n'}
          2. Is KeyboardAvoidingView behavior correct on iOS vs Android?{'\n'}
          3. Does the ScrollView content adjust properly?{'\n'}
          4. Any flickering or layout jumps when keyboard appears/disappears?
        </ThemedText>
      </ThemedView>

      <ThemedView style={styles.stepContainer}>
        <Link href="/modal">
          <Link.Trigger>
            <ThemedText type="subtitle">Other: Modal Example</ThemedText>
          </Link.Trigger>
          <Link.Preview />
          <Link.Menu>
            <Link.MenuAction title="Action" icon="cube" onPress={() => alert('Action pressed')} />
            <Link.MenuAction
              title="Share"
              icon="square.and.arrow.up"
              onPress={() => alert('Share pressed')}
            />
            <Link.Menu title="More" icon="ellipsis">
              <Link.MenuAction
                title="Delete"
                icon="trash"
                destructive
                onPress={() => alert('Delete pressed')}
              />
            </Link.Menu>
          </Link.Menu>
        </Link>

        <ThemedText>
          {`Tap to explore other examples.`}
        </ThemedText>
      </ThemedView>
    </ParallaxScrollView>
  );
}

const styles = StyleSheet.create({
  titleContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  stepContainer: {
    gap: 8,
    marginBottom: 8,
  },
  reactLogo: {
    height: 178,
    width: 290,
    bottom: 0,
    left: 0,
    position: 'absolute',
  },
  bugDemoContainer: {
    gap: 12,
    marginBottom: 16,
    padding: 16,
    backgroundColor: 'rgba(220, 38, 38, 0.1)',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: 'rgba(220, 38, 38, 0.3)',
  },
  bugDescription: {
    lineHeight: 22,
  },
  primaryButton: {
    backgroundColor: '#348352',
    paddingVertical: 14,
    paddingHorizontal: 24,
    borderRadius: 12,
    alignItems: 'center',
    marginTop: 8,
  },
  primaryButtonText: {
    color: '#ffffff',
    fontSize: 16,
    fontWeight: '600',
  },
});
