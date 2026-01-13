import React from "react";
import "./globals.css";

import { Toaster } from "@/components/ui/toaster";
import { Providers } from "@/ui/providers/Providers";

export const metadata = {
  title: "AC Milan Backoffice",
  description: "Management Console",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>
        <Providers>{children}</Providers>
        <Toaster />
      </body>
    </html>
  );
}

