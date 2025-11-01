import { Roboto } from "next/font/google";
import { Inter } from "next/font/google";

export const fontSans = Roboto({
  variable: "--font-sans",
  subsets: ["latin", "cyrillic"],
});

export const fontMono = Inter({
  variable: "--font-mono",
  subsets: ["latin", "cyrillic"],
});
