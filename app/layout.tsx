import type { Metadata } from 'next';
import { Inter, Noto_Serif } from 'next/font/google';
import './globals.css';
import Navigation from '@/components/Navigation';
import Footer from '@/components/Footer';
import WhatsAppButton from '@/components/WhatsAppButton';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', weight: ['300', '400'] });
const notoSerif = Noto_Serif({ subsets: ['latin'], variable: '--font-noto-serif', weight: ['300'] });

export const metadata: Metadata = {
  title: 'Maison LuNoÏs | Sculpteur & Marbrier d\'Art à Toulon, Var (83)',
  description: 'Marbrerie d\'art et surfaces d\'exception',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="fr" suppressHydrationWarning className={`${inter.variable} ${notoSerif.variable}`}>
      <body suppressHydrationWarning className="font-body antialiased bg-background text-on-surface selection:bg-primary selection:text-background">
        <Navigation />
        <main className="min-h-screen pt-24">
          {children}
        </main>
        <Footer />
        <WhatsAppButton />
      </body>
    </html>
  );
}
