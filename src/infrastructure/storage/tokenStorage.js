let authToken = null;
let motmVotesToken = null;

export function getAuthToken() {
  return authToken;
}

export function setAuthToken(token) {
  authToken = typeof token === "string" && token.trim() ? token : null;
}

export function clearAuthToken() {
  authToken = null;
}

export function getMotmVotesToken() {
  return motmVotesToken;
}

export function setMotmVotesToken(token) {
  motmVotesToken = typeof token === "string" && token.trim() ? token : null;
}

export function clearMotmVotesToken() {
  motmVotesToken = null;
}

