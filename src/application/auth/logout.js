import {
  clearAuthToken,
  clearMotmVotesToken,
} from "@/infrastructure/storage/tokenStorage";

export function logout() {
  clearAuthToken();
  clearMotmVotesToken();
}
