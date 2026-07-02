import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'ChatClone',
  description: 'A ChatGPT-style AI chat app',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="text-gray-100">{children}</body>
    </html>
  );
}
