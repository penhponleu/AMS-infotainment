import { Battambang } from "next/font/google";
import "./globals.css";

const battambang = Battambang({
  subsets: ["khmer", "latin"],
  weight: ["400", "700"],
  display: "swap"
});

export const metadata = {
  title: "AMS Infotainment",
  description: "Next.js homepage inspired by the AMS infotainment layout."
};

export default function RootLayout({ children }) {
  return (
    <html lang="km">
      <body className={battambang.className}>{children}</body>
    </html>
  );
}
