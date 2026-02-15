import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import Dock from '@/components/Dock';
import BackgroundOrnaments from '@/components/BackgroundOrnaments';

const inter = Inter({ subsets: ['latin'] });

export const metadata: Metadata = {
  title: 'Mohammad Arham Imam - Software Engineer',
  description: 'Full-stack Software Engineer with 2+ years of experience building scalable SaaS platforms',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={inter.className}>
        <BackgroundOrnaments />
        {children}
        <Dock />
      </body>
    </html>
  );
}
