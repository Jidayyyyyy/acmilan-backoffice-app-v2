import { clearAuthToken } from "@/infrastructure/storage/tokenStorage";

export async function logout() {
  clearAuthToken();
}

