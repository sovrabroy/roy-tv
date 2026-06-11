'use client';

import Link from 'next/link';
import { Tv, Search, Menu, X, Play, Download } from 'lucide-react';
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { categories, countries } from '@/lib/data';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);

  useEffect(() => {
    window.addEventListener('beforeinstallprompt', (e) => {
      e.preventDefault();
      setDeferredPrompt(e);
    });
  }, []);

  const handleInstallClick = () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      deferredPrompt.userChoice.then((choiceResult: any) => {
        setDeferredPrompt(null);
      });
    } else {
      window.alert("আপনার ব্রাউজারের 'Add to Home Screen' বা 'Install app' অপশনটি ব্যবহার করে অ্যাপটি ইনস্টল করুন।");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 right-0 z-50 h-14 md:h-16 flex items-center justify-between px-4 md:px-8 bg-black/90 md:bg-black/80 backdrop-blur-md border-b border-white/5 md:border-brand-gold-muted/20">
        <div className="flex items-center justify-between w-full max-w-7xl mx-auto">
          <div className="flex items-center gap-10">
            <Link href="/" className="flex items-center gap-2">
              <Tv className="w-6 h-6 md:w-8 md:h-8 text-brand-gold" />
              <span className="text-xl md:text-2xl font-bold bg-gradient-to-r from-brand-gold via-brand-gold-muted to-brand-gold-dark bg-clip-text text-transparent tracking-tight">ROY TV</span>
            </Link>
            
            <div className="hidden lg:flex gap-6 text-sm font-medium">
              <Link href="/" className="text-brand-gold border-b-2 border-brand-gold pb-1">হোম</Link>
              <Link href="/bivag" className="hover:text-brand-gold transition-colors">লাইভ</Link>
              <Link href="/desh" className="hover:text-brand-gold transition-colors">দেশ</Link>
              <Link href="/bivag/খেলা" className="hover:text-brand-gold transition-colors">খেলা</Link>
              <Link href="/bivag/সংবাদ" className="hover:text-brand-gold transition-colors">সংবাদ</Link>
              <Link href="/bivag/সিনেমা" className="hover:text-brand-gold transition-colors">সিনেমা</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Download App Button */}
            <button onClick={handleInstallClick} className="hidden sm:flex items-center justify-center gap-1.5 bg-brand-gold hover:bg-brand-gold-muted text-black px-3 py-1.5 rounded-full text-xs font-bold shadow-md transition-colors">
              <Download className="w-4 h-4" />
              Download App
            </button>
            <button onClick={handleInstallClick} className="sm:hidden flex items-center justify-center bg-brand-gold hover:bg-brand-gold-muted text-black p-1.5 rounded-full shadow-md transition-colors" title="Download App">
              <Download className="w-4 h-4" />
            </button>

            <div className="relative hidden md:flex items-center bg-brand-surface border border-brand-gold-muted/30 rounded-full px-4 py-1.5 w-64 text-sm">
              <input 
                type="text" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="খুঁজুন..." 
                className="bg-transparent border-none text-brand-text placeholder:text-brand-text/50 w-full focus:outline-none"
              />
              <div className="absolute right-3 opacity-60">
                <Search className="w-4 h-4 text-brand-text" />
              </div>
            </div>
            
            {/* Mobile Search Icon */}
            <button className="md:hidden text-zinc-300 hover:text-brand-gold p-1">
              <Search className="w-5 h-5" />
            </button>
          </div>
        </div>
      </nav>
    </>
  );
}
