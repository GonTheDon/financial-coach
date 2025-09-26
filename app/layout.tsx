import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import './globals.css';
import { cn } from '@/lib/utils';
import Providers from '@/components/providers';

const inter = Inter({ subsets: ['latin'], variable: '--font-sans' });

export const metadata: Metadata = {
  title: 'EasyWealth AI',
  description: 'AI-powered financial coach for Indian investors',
  metadataBase: new URL('https://easywealth.ai.local'),
  openGraph: {
    title: 'EasyWealth AI',
    description: 'Personalised financial planning with AI insights.',
    url: 'https://easywealth.ai.local',
    siteName: 'EasyWealth AI'
  }
};

export default function RootLayout({
  children
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={cn('min-h-screen bg-slate-950 text-slate-100', inter.variable)}>
        <Providers>
          <div className="flex min-h-screen flex-col">{children}</div>
        </Providers>
      </body>
    </html>
  );
}
