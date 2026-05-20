import { create } from 'zustand';
import * as SecureStore from 'expo-secure-store';
import { api } from '../services/api';
import { connectSocket, disconnectSocket } from '../services/socket';

interface AuthState {
  accessToken: string | null;
  refreshToken: string | null;
  userId: string | null;
  isGuest: boolean;
  setTokens: (access: string, refresh: string, userId: string, isGuest: boolean) => Promise<void>;
  login: (email: string, password: string) => Promise<void>;
  guestLogin: (deviceId: string) => Promise<void>;
  logout: () => Promise<void>;
  hydrate: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set, get) => ({
  accessToken: null,
  refreshToken: null,
  userId: null,
  isGuest: false,

  async setTokens(access, refresh, userId, isGuest) {
    await SecureStore.setItemAsync('accessToken', access);
    await SecureStore.setItemAsync('refreshToken', refresh);
    set({ accessToken: access, refreshToken: refresh, userId, isGuest });
    connectSocket(access);
  },

  async login(email, password) {
    const res = await api<{
      accessToken: string;
      refreshToken: string;
      user: { id: string; isGuest: boolean };
    }>('/auth/login', { method: 'POST', body: JSON.stringify({ email, password }) });
    await get().setTokens(res.accessToken, res.refreshToken, res.user.id, res.user.isGuest);
  },

  async guestLogin(deviceId) {
    const res = await api<{
      accessToken: string;
      refreshToken: string;
      user: { id: string; isGuest: boolean };
    }>('/auth/guest', { method: 'POST', body: JSON.stringify({ deviceId }) });
    await get().setTokens(res.accessToken, res.refreshToken, res.user.id, res.user.isGuest);
  },

  async logout() {
    const { refreshToken, accessToken } = get();
    if (refreshToken && accessToken) {
      await api('/auth/logout', {
        method: 'POST',
        token: accessToken,
        body: JSON.stringify({ refreshToken }),
      }).catch(() => undefined);
    }
    await SecureStore.deleteItemAsync('accessToken');
    await SecureStore.deleteItemAsync('refreshToken');
    disconnectSocket();
    set({ accessToken: null, refreshToken: null, userId: null, isGuest: false });
  },

  async hydrate() {
    const access = await SecureStore.getItemAsync('accessToken');
    const refresh = await SecureStore.getItemAsync('refreshToken');
    if (access && refresh) {
      set({ accessToken: access, refreshToken: refresh });
      connectSocket(access);
    }
  },
}));
