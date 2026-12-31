import { create } from 'zustand';

export interface UserProfile {
  id: string;
  name: string;
  email: string;
  avatar?: string;
  provider: 'email' | 'google' | 'github';
  createdAt: string;
}

interface OAuthProviders {
  google: boolean;
  github: boolean;
}

interface AuthResult {
  ok: boolean;
  error?: string;
}

interface AuthState {
  user: UserProfile | null;
  token: string | null;
  isAuthenticated: boolean;
  isCheckingSession: boolean;
  isAuthModalOpen: boolean;
  authModalMode: 'signin' | 'signup';
  oauthProviders: OAuthProviders;
  oauthNotice: string | null;
  openAuthModal: (mode?: 'signin' | 'signup') => void;
  closeAuthModal: () => void;
  clearOAuthNotice: () => void;
  checkSession: () => Promise<void>;
  fetchProviders: () => Promise<void>;
  loginWithEmail: (email: string, password: string) => Promise<AuthResult>;
  registerWithEmail: (name: string, email: string, password: string) => Promise<AuthResult>;
  loginWithOAuth: (provider: 'google' | 'github') => Promise<AuthResult>;
  logout: () => Promise<void>;
}

const TOKEN_KEY = 'algoverse-token';
const LEGACY_USER_KEY = 'algoverse-user';
const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '/api').replace(/\/$/, '');

function getStoredToken(): string | null {
  if (typeof window === 'undefined') return null;
  try {
    return localStorage.getItem(TOKEN_KEY);
  } catch {
    return null;
  }
}

function saveToken(token: string): void {
  localStorage.setItem(TOKEN_KEY, token);
  // Remove legacy dummy user key if present
  localStorage.removeItem(LEGACY_USER_KEY);
}

function clearToken(): void {
  localStorage.removeItem(TOKEN_KEY);
  localStorage.removeItem(LEGACY_USER_KEY);
}

async function parseErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json();
    if (typeof data?.error === 'string' && data.error.trim()) return data.error;
    return fallback;
  } catch {
    return fallback;
  }
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  token: getStoredToken(),
  isAuthenticated: false,
  isCheckingSession: true,
  isAuthModalOpen: false,
  authModalMode: 'signin',
  oauthProviders: { google: false, github: false },
  oauthNotice: null,

  openAuthModal: (mode = 'signin') =>
    set({ isAuthModalOpen: true, authModalMode: mode }),

  closeAuthModal: () =>
    set({ isAuthModalOpen: false, oauthNotice: null }),

  clearOAuthNotice: () => set({ oauthNotice: null }),

  fetchProviders: async () => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/providers`);
      if (!res.ok) return;
      const data = (await res.json()) as Partial<OAuthProviders>;
      set({
        oauthProviders: {
          google: Boolean(data.google),
          github: Boolean(data.github),
        },
      });
    } catch {
      // Backend unreachable; leave defaults false
    }
  },

  checkSession: async () => {
    // Handle OAuth callback query parameters if present
    if (typeof window !== 'undefined') {
      const params = new URLSearchParams(window.location.search);
      const callbackToken = params.get('auth_token');
      const callbackError = params.get('auth_error');

      if (callbackToken || callbackError) {
        params.delete('auth_token');
        params.delete('auth_error');
        const nextQuery = params.toString();
        const cleanUrl = `${window.location.pathname}${nextQuery ? `?${nextQuery}` : ''}${window.location.hash}`;
        window.history.replaceState({}, document.title, cleanUrl);
      }

      if (callbackToken) {
        saveToken(callbackToken);
        set({ token: callbackToken });
      } else if (callbackError) {
        set({ isAuthModalOpen: true, authModalMode: 'signin', oauthNotice: callbackError });
      }
    }

    // Remove legacy dummy localStorage entry from previous version
    if (typeof window !== 'undefined') {
      localStorage.removeItem(LEGACY_USER_KEY);
    }

    const token = getStoredToken();
    if (!token) {
      set({ user: null, token: null, isAuthenticated: false, isCheckingSession: false });
      return;
    }

    try {
      const res = await fetch(`${API_BASE_URL}/auth/me`, {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) {
        clearToken();
        set({ user: null, token: null, isAuthenticated: false, isCheckingSession: false });
        return;
      }

      const data = (await res.json()) as { user: UserProfile };
      set({
        user: data.user,
        token,
        isAuthenticated: true,
        isCheckingSession: false,
      });
    } catch {
      set({ user: null, isAuthenticated: false, isCheckingSession: false });
    }
  },

  loginWithEmail: async (email: string, password: string): Promise<AuthResult> => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/login`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email: email.trim(), password }),
      });

      if (!res.ok) {
        const error = await parseErrorMessage(res, 'Invalid email or password.');
        return { ok: false, error };
      }

      const data = (await res.json()) as { token: string; user: UserProfile };
      saveToken(data.token);
      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        oauthNotice: null,
      });
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Unable to reach the authentication server. Make sure the backend server is running on port 5000.',
      };
    }
  },

  registerWithEmail: async (
    name: string,
    email: string,
    password: string
  ): Promise<AuthResult> => {
    try {
      const res = await fetch(`${API_BASE_URL}/auth/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), email: email.trim(), password }),
      });

      if (!res.ok) {
        const error = await parseErrorMessage(res, 'Could not create account. Please try again.');
        return { ok: false, error };
      }

      const data = (await res.json()) as { token: string; user: UserProfile };
      saveToken(data.token);
      set({
        user: data.user,
        token: data.token,
        isAuthenticated: true,
        oauthNotice: null,
      });
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Unable to reach the authentication server. Make sure the backend server is running on port 5000.',
      };
    }
  },

  loginWithOAuth: async (provider: 'google' | 'github'): Promise<AuthResult> => {
    const label = provider === 'google' ? 'Google' : 'GitHub';
    try {
      const res = await fetch(`${API_BASE_URL}/auth/providers`);
      if (!res.ok) {
        return {
          ok: false,
          error: 'Authentication server is unavailable. Start the backend server on port 5000 and try again.',
        };
      }
      const providers = (await res.json()) as OAuthProviders;
      set({ oauthProviders: providers });

      if (!providers[provider]) {
        const envVars =
          provider === 'google'
            ? 'GOOGLE_CLIENT_ID & GOOGLE_CLIENT_SECRET'
            : 'GITHUB_CLIENT_ID & GITHUB_CLIENT_SECRET';
        return {
          ok: false,
          error: `${label} sign-in is not configured yet. Add ${envVars} in server/.env, or continue with Email & Password below.`,
        };
      }

      const targetUrl = API_BASE_URL.startsWith('http')
        ? `${API_BASE_URL}/auth/oauth/${provider}`
        : `${window.location.origin}${API_BASE_URL}/auth/oauth/${provider}`;
      window.location.href = targetUrl;
      return { ok: true };
    } catch {
      return {
        ok: false,
        error: 'Unable to reach the authentication server. Make sure the backend server is running on port 5000.',
      };
    }
  },

  logout: async () => {
    const token = get().token;
    clearToken();
    set({ user: null, token: null, isAuthenticated: false });
    if (token) {
      try {
        await fetch(`${API_BASE_URL}/auth/logout`, {
          method: 'POST',
          headers: { Authorization: `Bearer ${token}` },
        });
      } catch {
        // Already cleared client session
      }
    }
  },
}));
