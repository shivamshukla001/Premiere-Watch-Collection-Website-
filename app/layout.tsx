'use client'
import {Playfair_Display} from "next/font/google";
import "./globals.css";
import { SessionProvider } from "next-auth/react"
import Navbar from "./component/Navbar";
import Footer from "./component/Footer";
import ReduxProviders from './redux/Providers';
import { ThemeProvider } from './context/ThemeContext';

const playfair = Playfair_Display({
  subsets: ['latin'],
  display: 'swap',
  variable: '--font-playfair',
});

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning className="dark">
      <body className={`${playfair.variable} min-h-screen flex flex-col`}>
        <ThemeProvider>
          <SessionProvider>
            <ReduxProviders>
              <Navbar />
              <main className="grow bg-background text-foreground">
                {children}
              </main>
              <Footer />
            </ReduxProviders>
          </SessionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}