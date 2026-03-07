const KEYS = {
  ACCESS_TOKEN: 'bab_access_token',
  REFRESH_TOKEN: 'bab_refresh_token',
  USER: 'bab_user',
};

export const authUtils = {
  setAccessToken(token) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.ACCESS_TOKEN, token);
  },

  getAccessToken() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(KEYS.ACCESS_TOKEN);
  },

  setRefreshToken(token) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.REFRESH_TOKEN, token);
  },

  getRefreshToken() {
    if (typeof window === 'undefined') return null;
    return localStorage.getItem(KEYS.REFRESH_TOKEN);
  },

  setUser(user) {
    if (typeof window === 'undefined') return;
    localStorage.setItem(KEYS.USER, JSON.stringify(user));
  },

  getUser() {
    if (typeof window === 'undefined') return null;
    try {
      const raw = localStorage.getItem(KEYS.USER);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  },

  clearAuth() {
    if (typeof window === 'undefined') return;
    Object.values(KEYS).forEach((key) => localStorage.removeItem(key));
  },

  isLoggedIn() {
    return !!this.getAccessToken();
  },
};

// Named exports for dashboard.js compatibility
export const getToken = () => authUtils.getAccessToken();
export const getUser = () => authUtils.getUser();
export const clearAuth = () => authUtils.clearAuth();
