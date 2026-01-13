import { getAuthToken } from "@/infrastructure/storage/tokenStorage";

const AUTH_SET_TOKEN = "auth/SET_TOKEN";
const AUTH_CLEAR_TOKEN = "auth/CLEAR_TOKEN";

export function setToken(token) {
  return { type: AUTH_SET_TOKEN, payload: token };
}

export function clearToken() {
  return { type: AUTH_CLEAR_TOKEN };
}

export function getInitialAuthState() {
  const token = getAuthToken();
  return {
    token: token || null,
    isAuthenticated: Boolean(token),
  };
}

export function authReducer(state = getInitialAuthState(), action) {
  switch (action.type) {
    case AUTH_SET_TOKEN: {
      const token = action.payload;
      return {
        token,
        isAuthenticated: Boolean(token),
      };
    }
    case AUTH_CLEAR_TOKEN:
      return { token: null, isAuthenticated: false };
    default:
      return state;
  }
}

