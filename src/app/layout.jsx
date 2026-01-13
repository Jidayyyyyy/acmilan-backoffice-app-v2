import React from "react";

export const metadata = {
  title: "AC Milan Backoffice",
  description: "Management Console",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}

