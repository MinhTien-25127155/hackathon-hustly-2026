// src/app/layout.tsx -- TypeScript / root layout / Next.js App Router / HACK@HUSTLY
import type { Metadata } from 'next';
import { Be_Vietnam_Pro, JetBrains_Mono } from 'next/font/google';
import './globals.css';
import { DemoStoreProvider } from '@/lib/store';
import { TopNav } from '@/components/TopNav';

const sans = Be_Vietnam_Pro({
  subsets: ['latin', 'vietnamese'],
  weight: ['400', '500', '600', '700', '800'],
  variable: '--font-sans',
});

const mono = JetBrains_Mono({
  subsets: ['latin', 'vietnamese'],
  weight: ['500', '700'],
  variable: '--font-mono',
});

export const metadata: Metadata = {
  title: 'hustlyspace · Team-Up Card & Pool 2.0 (HACK@HUSTLY 2026)',
  description:
    'Prototype 3 màn hình khép kín cho luồng tìm đồng đội: /create-card, /join/[slug] và /pool.',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="vi" className={`${sans.variable} ${mono.variable}`}>
      <body className="font-sans antialiased selection:bg-[#ff5a36]/30 selection:text-white">
        <DemoStoreProvider>
          <TopNav />
          <main className="mx-auto w-full max-w-6xl px-4 pb-20 pt-6 sm:px-6">
            {children}
          </main>
        </DemoStoreProvider>
      </body>
    </html>
  );
}
