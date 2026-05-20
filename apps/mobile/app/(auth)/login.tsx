import { useState } from 'react';
import {
  View,
  Text,
  TextInput,
  Pressable,
  StyleSheet,
  Alert,
  Image,
  KeyboardAvoidingView,
  Platform,
} from 'react-native';
import { useRouter } from 'expo-router';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useAuthStore } from '../../src/store/useAuthStore';
import { colors } from '../../src/theme/colors';

const LOGO_URI =
  'https://lh3.googleusercontent.com/aida/ADBb0ugnRSraK2HwSA3PungRQKnGOeLBgzzUZSzLG72e3wXHsQKIgclOXQSSz6BSG0r8_sy5xZBuCNI5YbYpiEQDx3p3aOzgJZ5bx3ucf6RHwWcJ4oMyVEarQ2Md2ez2Hxz4YmnWEz2prkCVZU7XqjpDBN7oRSQMQpBKvmzGYnWWNXrSDdQGEsW-HXBFNvRuCURq4kL0oTzC-vPCXKKbhh-IZTIPw_RTm33pwneVoi63wf-DcDkqH79kf09Lhup4';

export default function LoginScreen() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const login = useAuthStore((s) => s.login);
  const guestLogin = useAuthStore((s) => s.guestLogin);
  const router = useRouter();

  const onLogin = async () => {
    setLoading(true);
    try {
      await login(email, password);
      router.replace('/(main)/home');
    } catch (e) {
      Alert.alert('Login failed', (e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  const onGuest = async () => {
    setLoading(true);
    try {
      await guestLogin(`device-${Date.now()}`);
      router.replace('/(main)/home');
    } catch (e) {
      Alert.alert('Guest login failed', (e as Error).message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.safe} edges={['left', 'right', 'top', 'bottom']}>
      <View style={styles.scenery}>
        <View style={styles.skyBand} />
        <View style={styles.cloudA} />
        <View style={styles.cloudB} />
        <View style={styles.hillBack} />
        <View style={styles.hillFront} />
      </View>

      <KeyboardAvoidingView
        style={styles.row}
        behavior={Platform.OS === 'ios' ? 'padding' : undefined}
      >
        <View style={styles.brandPane}>
          <View style={styles.logoGlow} />
          <Image source={{ uri: LOGO_URI }} style={styles.logo} resizeMode="contain" />
        </View>

        <View style={styles.formPane}>
          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Welcome Back!</Text>
              <Text style={styles.cardSub}>Ready to tend to your farm?</Text>
            </View>

            <View style={styles.fields}>
              <TextInput
                style={styles.input}
                placeholder="Farmer's Email"
                placeholderTextColor={colors.textMuted}
                value={email}
                onChangeText={setEmail}
                autoCapitalize="none"
                keyboardType="email-address"
              />
              <TextInput
                style={styles.input}
                placeholder="Secret Barn Code"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <Pressable
                style={({ pressed }) => [styles.btnPrimary, pressed && styles.btnPressed]}
                onPress={onLogin}
                disabled={loading}
              >
                <Text style={styles.btnPrimaryText}>{loading ? '...' : 'Log in'}</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [styles.btnOutline, pressed && styles.btnPressed]}
                onPress={() => router.push('/(auth)/register')}
              >
                <Text style={styles.btnOutlineText}>Create account</Text>
              </Pressable>
            </View>

            <Pressable onPress={onGuest} disabled={loading}>
              <Text style={styles.guest}>Play as guest</Text>
            </Pressable>
          </View>
        </View>
      </KeyboardAvoidingView>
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
    height: '55%',
    backgroundColor: colors.sky,
    opacity: 0.35,
  },
  cloudA: {
    position: 'absolute',
    top: 16,
    left: 32,
    width: 96,
    height: 40,
    borderRadius: 20,
    backgroundColor: colors.sky,
    opacity: 0.7,
  },
  cloudB: {
    position: 'absolute',
    top: 40,
    right: 48,
    width: 120,
    height: 48,
    borderRadius: 24,
    backgroundColor: colors.sky,
    opacity: 0.5,
  },
  hillBack: {
    position: 'absolute',
    bottom: -24,
    left: -40,
    right: -40,
    height: 120,
    borderTopLeftRadius: 200,
    borderTopRightRadius: 200,
    backgroundColor: colors.meadow,
    opacity: 0.85,
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
  },
  hillFront: {
    position: 'absolute',
    bottom: -8,
    left: -20,
    right: -20,
    height: 88,
    borderTopLeftRadius: 160,
    borderTopRightRadius: 160,
    backgroundColor: colors.meadow,
    borderTopWidth: 2,
    borderTopColor: colors.secondary,
  },
  row: { flex: 1, flexDirection: 'row', zIndex: 1 },
  brandPane: {
    width: '45%',
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 16,
  },
  logoGlow: {
    position: 'absolute',
    width: '80%',
    height: '70%',
    borderRadius: 999,
    backgroundColor: 'rgba(255,255,255,0.4)',
  },
  logo: { width: '90%', height: '85%', maxHeight: 280 },
  formPane: {
    width: '55%',
    justifyContent: 'center',
    paddingRight: 16,
    paddingVertical: 12,
  },
  card: {
    flex: 1,
    maxHeight: 350,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 20,
    justifyContent: 'space-between',
    shadowColor: colors.text,
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 28,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  cardSub: {
    fontSize: 16,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  fields: { gap: 10, marginTop: 8 },
  input: {
    backgroundColor: colors.canvas,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 12,
    minHeight: 48,
    fontSize: 16,
    color: colors.text,
  },
  btnPrimary: {
    backgroundColor: colors.primary,
    borderRadius: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#E67550',
    marginTop: 4,
  },
  btnPrimaryText: { color: '#fff', fontWeight: '800', fontSize: 16, letterSpacing: 0.5 },
  btnOutline: {
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    borderBottomWidth: 4,
    borderBottomColor: colors.primary,
  },
  btnOutlineText: { color: colors.primary, fontWeight: '700', fontSize: 16 },
  btnPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  guest: { textAlign: 'center', color: colors.textMuted, fontSize: 13, textDecorationLine: 'underline' },
});
