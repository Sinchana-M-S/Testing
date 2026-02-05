import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'TalkMateAI',
  description: 'Real-time Voice-Controlled 3D Avatar with Multimodal AI'
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="antialiased">{children}</body>
    </html>
  );
}
