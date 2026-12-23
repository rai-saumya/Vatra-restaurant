import type { Metadata, Viewport } from "next";
import "@fontsource/italiana/latin.css";
import "@fontsource-variable/figtree";
import "./globals.css";
import { site } from "@/lib/content";

export const metadata: Metadata = {
  title: `${site.name}, dinner from the fire`,
  description: site.description,
};

export const viewport: Viewport = { themeColor: "#120e0c" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <body>{children}</body>
    </html>
  );
}
