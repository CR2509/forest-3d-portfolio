import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'Portfolio | Cinematic Experience',
  description: 'A cinematic 3D portfolio experience',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased min-h-screen bg-[#030712] text-gray-200 font-sans">
        {children}
      </body>
    </html>
  );
}
