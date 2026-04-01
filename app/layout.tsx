import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { ThemeProvider } from "@/components/ThemeProvider";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  title: {
    default: "Ilham Ardiansyah | Full-Stack Developer",
    template: "%s | Ilham Ardiansyah",
  },
  description:
    "Full-Stack Developer & Creative Technologist. Building modern web experiences with Next.js, TypeScript, and more.",
  keywords: [
    "developer",
    "full-stack",
    "next.js",
    "react",
    "typescript",
    "portfolio",
  ],
  authors: [{ name: "Muhammad Ilham Ardiansyah" }],
  openGraph: {
    type: "website",
    locale: "id_ID",
    title: "Ilham Ardiansyah | Full-Stack Developer",
    description:
      "Full-Stack Developer & Creative Technologist building modern web experiences.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <Navbar />
          <main>{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
