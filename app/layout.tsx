import './globals.css';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'WebApp Guide Builder',
  description: 'Build step-by-step guides for web applications.',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light">
      <body className="min-h-screen">{children}</body>
    </html>
  );
}