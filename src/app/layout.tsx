import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "School Fee Book",
  description: "School fee management and collection system",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
