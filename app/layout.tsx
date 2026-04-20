import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import './globals.css';

export const metadata: Metadata = {
  title: 'ZeyroHub | Software Development Startup',
  description: 'ZeyroHub delivers modern product engineering, cloud-native solutions, and end-to-end digital experiences.',
  openGraph: {
    title: 'ZeyroHub',
    description: 'Modern software development, cloud-native apps, and product design for ambitious teams.',
    type: 'website',
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
