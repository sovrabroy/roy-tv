import type {Metadata} from 'next';
import { Hind_Siliguri } from 'next/font/google';
import Navbar from '@/components/Navbar';
import BottomNav from '@/components/BottomNav';
import { ChannelProvider } from '@/context/ChannelContext';
import PWAProvider from '@/context/PWAProvider';
import './globals.css';

const hindSiliguri = Hind_Siliguri({
  subsets: ['bengali', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  variable: '--font-sans',
});

export const metadata: Metadata = {
  title: 'ROY TV - Live TV App',
  description: 'Premium Live TV streaming platform. Developer: Sovrab Roy.',
};

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="bn" className={`${hindSiliguri.variable} font-sans`}>
      <body className="bg-brand-bg text-brand-text min-h-screen flex flex-col overflow-x-hidden" suppressHydrationWarning>
        <ChannelProvider>
          <PWAProvider>
            <Navbar />
            <main className="flex-1 mt-14 md:mt-16 flex flex-col">
              {children}
            </main>
            
            <BottomNav />
            
            <footer className="flex flex-col md:flex-row pb-20 md:pb-0 pt-4 md:pt-0 h-auto md:h-10 shrink-0 bg-black border-t border-brand-gold-muted/10 px-4 md:px-8 items-center justify-center md:justify-between text-[10px] text-white/40 tracking-wider uppercase mt-auto gap-2 md:gap-0">
              <div className="flex gap-4 md:gap-6 flex-wrap justify-center text-center">
                <span>&copy; {new Date().getFullYear()} ROY TV - Developed by Sovrab Roy</span>
                <span className="hidden sm:inline">প্রাইভেসী পলিসি</span>
                <span className="hidden sm:inline">টার্মস অব সার্ভিস</span>
              </div>
              <div className="flex items-center gap-4 justify-center">
                <div className="flex items-center gap-1.5 text-[#00FF00]">
                  <div className="w-1.5 h-1.5 bg-[#00FF00] rounded-full"></div> সার্ভার স্ট্যাটাস: অনলাইন
                </div>
                <div className="hidden sm:block text-white/60">অ্যাক্টিভ ইউজার: ৪,৯২২</div>
              </div>
            </footer>
          </PWAProvider>
        </ChannelProvider>
      </body>
    </html>
  );
}
