import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import Responsivenavbar from "@/components/Home/Navbar/Responsivenavbar";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";
import { ThemeProvider } from "@/components/Theme/ThemeProvider";

const font = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: "Joseph Njuguna — Full Stack Web Developer",
  description:
    "Modern full stack portfolio showcasing web applications, APIs, UI engineering, and cloud-ready solutions.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="custom-scrollbar" suppressHydrationWarning>
      <body className={font.className}>
        <ThemeProvider>
          <Responsivenavbar />
          {children}
          <Footer />
          <ScrollToTop />
        </ThemeProvider>
      </body>
    </html>
  );
}
