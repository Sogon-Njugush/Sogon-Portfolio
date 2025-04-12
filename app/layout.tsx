import type { Metadata } from "next";
import { Sora } from "next/font/google";
import "./globals.css";
import Responsivenavbar from "@/components/Home/Navbar/Responsivenavbar";
import Footer from "@/components/Home/Footer/Footer";
import ScrollToTop from "@/components/Helper/ScrollToTop";

const font = Sora({
  //variable: "--font-sora",
  subsets: ["latin"], 
  //display: "swap",
  weight: ["100","200", "300", "400", "500", "600", "700", "800"], 
});

// const geistSans = Geist({
//   variable: "--font-geist-sans",
//   subsets: ["latin"],
// });

// const geistMono = Geist_Mono({
//   variable: "--font-geist-mono",
//   subsets: ["latin"],
// });

export const metadata: Metadata = {
  title: "Joseph's Portfolio",
  description: "full stack developer",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="custom-scrollbar">
      <body
        className={font.className}
      >
        <Responsivenavbar/>
        {children}
        <Footer/>
        <ScrollToTop/>
      </body>
    </html>
  );
}
