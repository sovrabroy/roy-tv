'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Home, Tv, LayoutList, Settings } from 'lucide-react';

export default function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="md:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#111111]/95 backdrop-blur-xl border-t border-white/10 px-6 py-2 flex justify-between items-center pb-safe">
      <Link href="/" className={`flex flex-col items-center gap-1 w-16 ${pathname === '/' ? 'text-brand-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-zinc-500 hover:text-zinc-300'}`}>
        <Home className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-wide">হোম</span>
      </Link>
      <Link href="/bivag" className={`flex flex-col items-center gap-1 w-16 ${pathname?.startsWith('/bivag') ? 'text-brand-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-zinc-500 hover:text-zinc-300'}`}>
        <Tv className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-wide">টিভি</span>
      </Link>
      <Link href="/desh" className={`flex flex-col items-center gap-1 w-16 ${pathname?.startsWith('/desh') ? 'text-brand-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-zinc-500 hover:text-zinc-300'}`}>
        <LayoutList className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-wide">দেশ</span>
      </Link>
      <Link href="/admin" className={`flex flex-col items-center gap-1 w-16 ${pathname === '/admin' ? 'text-brand-gold drop-shadow-[0_0_8px_rgba(255,215,0,0.5)]' : 'text-zinc-500 hover:text-zinc-300'}`}>
        <Settings className="w-5 h-5" />
        <span className="text-[10px] font-medium tracking-wide">সেটিংস</span>
      </Link>
    </nav>
  );
}
