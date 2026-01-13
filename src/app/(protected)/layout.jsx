import React from "react";

import { AuthGate } from "@/ui/auth/AuthGate";
import { AppShell } from "@/ui/layout/AppShell";

export default function ProtectedLayout({ children }) {
  return (
    <AuthGate>
      <AppShell>{children}</AppShell>
    </AuthGate>
  );
}

