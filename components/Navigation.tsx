'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';

export default function Navigation() {
  const pathname = usePathname();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-background/80 backdrop-blur-[24px] border-b border-outline-variant/15">
        <div className="flex justify-between items-center px-6 md:px-12 py-6 max-w-7xl mx-auto">
          <Link href="/" className="font-headline text-xl tracking-[0.05em] text-on-surface">
            Maison LuNoÏs
          </Link>
          <div className="hidden lg:flex gap-12 items-center">
            <Link href="/" className={`font-headline text-sm uppercase tracking-[0.05em] transition-colors duration-300 ${pathname === '/' ? 'text-primary border-b border-primary pb-1' : 'text-on-surface/60 hover:text-primary'}`}>
              Accueil
            </Link>
            <Link href="/etude-projet" className={`font-headline text-sm uppercase tracking-[0.05em] transition-colors duration-300 ${pathname === '/etude-projet' ? 'text-primary border-b border-primary pb-1' : 'text-on-surface/60 hover:text-primary'}`}>
              Initier une étude
            </Link>
          </div>
          <button 
            className="lg:hidden text-on-surface p-2"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={24} strokeWidth={1.5} />
          </button>
        </div>
      </nav>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] bg-black flex flex-col items-center justify-center"
          >
            <button 
              className="absolute top-8 right-6 p-2 text-on-surface/60 hover:text-primary transition-colors"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={32} strokeWidth={1} />
            </button>
            <div className="flex flex-col gap-12 items-center">
              <Link 
                href="/" 
                onClick={() => setMobileMenuOpen(false)}
                className={`font-headline text-2xl uppercase tracking-[0.1em] transition-colors duration-300 ${pathname === '/' ? 'text-primary border-b border-primary pb-1' : 'text-on-surface/60 hover:text-primary'}`}
              >
                Accueil
              </Link>
              <Link 
                href="/etude-projet" 
                onClick={() => setMobileMenuOpen(false)}
                className={`font-headline text-2xl uppercase tracking-[0.1em] transition-colors duration-300 ${pathname === '/etude-projet' ? 'text-primary border-b border-primary pb-1' : 'text-on-surface/60 hover:text-primary'}`}
              >
                Initier une étude
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
