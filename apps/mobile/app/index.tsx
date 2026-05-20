import { useEffect, useRef } from 'react';
import { View, Text, StyleSheet, Image, Animated } from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../src/store/useAuthStore';
import { colors } from '../src/theme/colors';

const LOGO_URI =
  'https://lh3.googleusercontent.com/aida/ADBb0ugnRSraK2HwSA3PungRQKnGOeLBgzzUZSzLG72e3wXHsQKIgclOXQSSz6BSG0r8_sy5xZBuCNI5YbYpiEQDx3p3aOzgJZ5bx3ucf6RHwWcJ4oMyVEarQ2Md2ez2Hxz4YmnWEz2prkCVZU7XqjpDBN7oRSQMQpBKvmzGYnWWNXrSDdQGEsW-HXBFNvRuCURq4kL0oTzC-vPCXKKbhh-IZTIPw_RTm33pwneVoi63wf-DcDkqH79kf09Lhup4';

export default function SplashScreen() {
  const router = useRouter();
  const accessToken = useAuthStore((s) => s.accessToken);
  const progress = useRef(new Animated.Value(0)).current;

  useEffect(() => {
    Animated.timing(progress, {
      toValue: 1,
      duration: 1400,
      useNativeDriver: false,
    }).start();
  }, [progress]);

  useEffect(() => {
    const t = setTimeout(() => {
      if (accessToken) router.replace('/(main)/home');
      else router.replace('/(auth)/login');
    }, 1800);
    return () => clearTimeout(t);
  }, [accessToken, router]);

  const barWidth = progress.interpolate({
    inputRange: [0, 1],
    outputRange: ['8%', '88%'],
  });

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'top', 'bottom']}>
      <View style={styles.scenery}>
        <View style={styles.skyBand} />
        <View style={styles.cloudA} />
        <View style={styles.cloudB} />
        <View style={styles.hillBack} />
        <View style={styles.hillFront} />
      </View>

      <View style={styles.center}>
        <Image source={{ uri: LOGO_URI }} style={styles.logo} resizeMode="contain" />
        <Text style={styles.tagline}>Grow, trade & laugh together</Text>
        <Text style={styles.loadingLabel}>Loading pastures...</Text>
        <View style={styles.progressTrack}>
          <Animated.View style={[styles.progressFill, { width: barWidth }]} />
        </View>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  safe: { flex: 1, backgroundColor: colors.canvas },
  scenery: { ...StyleSheet.absoluteFillObject, overflow: 'hidden' },
  skyBand: {
    position: 'absolute',
    top: 0,
    left: 0,
    right: 0,
    height: '60%',
    backgroundColor: colors.sky,
    opacity: 0.4,
  },
  cloudA: {
    position: 'absolute',
    top: 24,
    left: '15%',
    width: 100,
    height: 44,
    borderRadius: 22,
    backgroundColor: colors.sky,
    opacity: 0.75,
  },
  cloudB: {
    position: 'absolute',
    top: 48,
    right: '18%',
    width: 130,
    height: 52,
    borderRadius: 26,
    backgroundColor: colors.sky,
    opacity: 0.55,
  },
  hillBack: {
    position: 'absolute',
    bottom: -20,
    left: -60,
    right: -60,
    height: 100,
    borderTopLeftRadius: 220,
    borderTopRightRadius: 220,
    backgroundColor: colors.meadow,
    opacity: 0.9,
  },
  hillFront: {
    position: 'absolute',
    bottom: 0,
    left: -30,
    right: -30,
    height: 72,
    borderTopLeftRadius: 180,
    borderTopRightRadius: 180,
    backgroundColor: colors.meadow,
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
  },
  center: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    zIndex: 1,
    paddingHorizontal: 32,
  },
  logo: { width: 280, height: 160, maxWidth: '70%' },
  tagline: { fontSize: 18, color: colors.textMuted, marginTop: 8, fontWeight: '600' },
  loadingLabel: { fontSize: 13, color: colors.textMuted, marginTop: 24 },
  progressTrack: {
    width: '70%',
    maxWidth: 360,
    height: 10,
    marginTop: 10,
    backgroundColor: colors.card,
    borderRadius: 8,
    borderWidth: 2,
    borderColor: colors.border,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
    backgroundColor: colors.primary,
    borderRadius: 6,
  },
});
