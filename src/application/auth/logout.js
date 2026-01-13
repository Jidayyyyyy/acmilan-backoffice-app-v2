import { clearAuthToken } from "@/infrastructure/storage/tokenStorage";

export function logout() {
  clearAuthToken();
}
