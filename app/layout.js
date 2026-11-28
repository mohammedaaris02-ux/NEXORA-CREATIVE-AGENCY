import { Plus_Jakarta_Sans, Jost } from "next/font/google";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

const jost = Jost({
  variable: "--font-body",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  title: "NEXORA | Creative Digital Agency",
  description:
    "NEXORA is a creative digital agency specializing in UI/UX design, web development, branding, and digital experiences.",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${plusJakartaSans.variable} ${jost.variable} antialiased`}
      suppressHydrationWarning
    >
      <body className="font-body text-[#17243A] bg-[#FFFDF8]">{children}</body>
    </html>
  );
}
