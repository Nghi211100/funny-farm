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
import { api } from '../../src/services/api';
import { useAuthStore } from '../../src/store/useAuthStore';
import { colors } from '../../src/theme/colors';

const MASCOT_URI =
  'https://lh3.googleusercontent.com/aida/ADBb0uhwRS2i1LUT9Z-aPVKd-X2culGJHrp2LF-3fi0OOizGAZcj0kHKGyIWUeg1Ou6cS36tM0mme5fA3Fy-pjJ1LPbQyNhw33gKitTF1PKK4wtkCwEBEdFWqIJ56gVawO1m3jEEJEVC5M0zPhYeykolTQBoniOjNWFr7ZQDUl-aKKz2ZdJyrIEvYr-sqztaQfhy4HmNw-8qT8V4Ppfn70wox9gmy70ZIAhz_MbQBZGGu2Y-sJgYiHlA6IaHKbg';

export default function RegisterScreen() {
  const [displayName, setDisplayName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const setTokens = useAuthStore((s) => s.setTokens);
  const guestLogin = useAuthStore((s) => s.guestLogin);
  const router = useRouter();

  const onRegister = async () => {
    setLoading(true);
    try {
      const res = await api<{
        accessToken: string;
        refreshToken: string;
        user: { id: string; isGuest: boolean };
      }>('/auth/register', {
        method: 'POST',
        body: JSON.stringify({ email, password, displayName }),
      });
      await setTokens(res.accessToken, res.refreshToken, res.user.id, res.user.isGuest);
      router.replace('/(main)/home');
    } catch (e) {
      Alert.alert('Register failed', (e as Error).message);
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
          <Text style={styles.headline}>Join Funny Farm</Text>
          <Image source={{ uri: MASCOT_URI }} style={styles.mascot} resizeMode="contain" />
        </View>

        <View style={styles.formPane}>
          <View style={styles.card}>
            <View>
              <Text style={styles.cardTitle}>Create your barn</Text>
              <Text style={styles.cardSub}>Start growing with friends</Text>
            </View>

            <View style={styles.fields}>
              <TextInput
                style={styles.input}
                placeholder="Farmer's Display Name"
                placeholderTextColor={colors.textMuted}
                value={displayName}
                onChangeText={setDisplayName}
              />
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
                placeholder="Secret Barn Password"
                placeholderTextColor={colors.textMuted}
                value={password}
                onChangeText={setPassword}
                secureTextEntry
              />

              <Pressable
                style={({ pressed }) => [styles.btnPrimary, pressed && styles.btnPressed]}
                onPress={onRegister}
                disabled={loading}
              >
                <Text style={styles.btnPrimaryText}>{loading ? '...' : 'Sign up'}</Text>
              </Pressable>

              <Pressable
                style={({ pressed }) => [styles.btnOutline, pressed && styles.btnPressed]}
                onPress={() => router.push('/(auth)/login')}
              >
                <Text style={styles.btnOutlineText}>Already have an account? Log in</Text>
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
  headline: {
    fontSize: 26,
    fontWeight: '800',
    color: colors.text,
    textAlign: 'center',
    marginBottom: 8,
  },
  mascot: { width: '75%', height: '60%', maxHeight: 200 },
  formPane: {
    width: '55%',
    justifyContent: 'center',
    paddingRight: 16,
    paddingVertical: 8,
  },
  card: {
    flex: 1,
    maxHeight: 360,
    backgroundColor: colors.card,
    borderRadius: 20,
    borderWidth: 2,
    borderColor: colors.border,
    padding: 16,
    justifyContent: 'space-between',
    shadowColor: colors.text,
    shadowOpacity: 0.1,
    shadowRadius: 16,
    shadowOffset: { width: 0, height: 8 },
    elevation: 4,
  },
  cardTitle: {
    fontSize: 24,
    fontWeight: '800',
    color: colors.primary,
    textAlign: 'center',
  },
  cardSub: {
    fontSize: 14,
    color: colors.textMuted,
    textAlign: 'center',
    marginTop: 4,
  },
  fields: { gap: 8, marginTop: 8 },
  input: {
    backgroundColor: colors.canvas,
    borderWidth: 2,
    borderColor: colors.border,
    borderRadius: 16,
    paddingHorizontal: 14,
    paddingVertical: 10,
    minHeight: 44,
    fontSize: 15,
    color: colors.text,
  },
  btnPrimary: {
    backgroundColor: colors.secondary,
    borderRadius: 16,
    minHeight: 48,
    alignItems: 'center',
    justifyContent: 'center',
    borderBottomWidth: 4,
    borderBottomColor: '#66BB6A',
    marginTop: 4,
  },
  btnPrimaryText: { color: '#fff', fontWeight: '800', fontSize: 16 },
  btnOutline: {
    borderWidth: 2,
    borderColor: colors.primary,
    borderRadius: 16,
    minHeight: 44,
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: colors.card,
    paddingHorizontal: 8,
  },
  btnOutlineText: { color: colors.primary, fontWeight: '700', fontSize: 13, textAlign: 'center' },
  btnPressed: { transform: [{ translateY: 2 }], borderBottomWidth: 2 },
  guest: { textAlign: 'center', color: colors.textMuted, fontSize: 13, textDecorationLine: 'underline' },
});
