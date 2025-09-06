import type { Metadata } from "next";
import { Inter, Fira_Code } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/providers/theme-provider";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

const firaCode = Fira_Code({
  variable: "--font-fira-code",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "Modern Portfolio - Full Stack Developer",
  description:
    "A stunning, modern portfolio showcasing cutting-edge web development skills and innovative projects. Built with Next.js, TypeScript, and advanced animations.",
  keywords: [
    "portfolio",
    "web developer",
    "full stack",
    "react",
    "next.js",
    "typescript",
    "modern design",
    "animations",
    "3D effects",
  ],
  authors: [{ name: "Sabih Ur Rehman", url: "https://yourwebsite.com" }],
  creator: "Sabih Ur Rehman",
  publisher: "Sabih Ur Rehman",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://yourwebsite.com",
    siteName: "Modern Portfolio",
    title: "Modern Portfolio - Full Stack Developer",
    description:
      "A stunning, modern portfolio showcasing cutting-edge web development skills.",
  },
  twitter: {
    card: "summary_large_image",
    title: "Modern Portfolio - Full Stack Developer",
    description:
      "A stunning, modern portfolio showcasing cutting-edge web development skills.",
    creator: "@yourusername",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${firaCode.variable} antialiased font-sans`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          {children}
        </ThemeProvider>
      </body>
    </html>
  );
}
