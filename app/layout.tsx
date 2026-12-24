import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  title: 'dear, ayen',
  description: 'a personal letter',
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="id"><body>{children}</body></html>;
}
