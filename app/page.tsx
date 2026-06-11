import { channels } from '@/lib/data';
import ChannelCard from '@/components/ChannelCard';
import { Play, TrendingUp, Sparkles, Trophy, Globe } from 'lucide-react';
import Link from 'next/link';

export default function HomePage() {
  const popularChannels = channels.filter(c => c.isPopular);
  const recentChannels = channels.filter(c => c.recentlyAdded);
  const sportsChannels = channels.filter(c => c.category === 'খেলা');
  const fifaChannels = channels.filter(c => c.category === 'ফিফা বিশ্বকাপ');

  return (
    <div className="pb-8 flex-1 bg-brand-bg">
      {/* App-like Hero Container */}
      <section className="relative w-full aspect-[4/3] sm:aspect-video lg:h-[55vh] max-h-[600px] shrink-0 bg-black flex items-end overflow-hidden mb-6">
        <div className="absolute inset-0 bg-cover bg-center opacity-50 md:opacity-40" style={{backgroundImage: "linear-gradient(to top, #080808 5%, transparent 100%), url('https://picsum.photos/seed/bdtv/1920/1080')"}}></div>
        <div className="absolute inset-0 bg-gradient-to-t from-brand-bg via-brand-bg/60 to-transparent block md:hidden"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-brand-bg via-transparent to-transparent hidden md:block"></div>
        
        <div className="relative z-10 w-full px-4 md:px-8 pb-8 md:pb-12 max-w-7xl mx-auto">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 mb-3">
              <span className="bg-red-600 px-2 py-0.5 rounded text-[10px] font-bold tracking-widest flex items-center gap-1 uppercase shadow-md">
                <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div> লাইভ
              </span>
              <span className="text-brand-gold text-[11px] font-bold tracking-wide uppercase bg-brand-gold/10 px-2 py-0.5 rounded border border-brand-gold/20">উন্মুক্ত চ্যানেলগুলো</span>
            </div>
            
            <h2 className="text-3xl md:text-5xl font-extrabold mb-3 leading-tight text-white drop-shadow-md">
              যেকোনো স্থানে, যেকোনো সময়<br />
              <span className="text-2xl md:text-3xl font-bold opacity-90 text-brand-gold-muted mt-1 inline-block drop-shadow-sm">ফ্রি লাইভ টিভি দেখুন</span>
            </h2>
            
            <p className="text-zinc-300 text-xs md:text-sm mb-6 leading-relaxed line-clamp-2 md:line-clamp-3 max-w-lg drop-shadow">
              খবর, খেলা, সিনেমা এবং বিনোদন সহ শত শত বাংলা ও আন্তর্জাতিক চ্যানেল উপভোগ করুন একদম বিনামূল্যে। কোনো সাবস্ক্রিপশন প্রয়োজন নেই।
            </p>
            
            <div className="flex flex-wrap gap-3">
              <Link href="/bivag" className="bg-brand-gold hover:bg-brand-gold-muted text-black px-6 py-2.5 rounded-md font-bold text-sm flex items-center gap-2 transition-colors shadow-lg shadow-brand-gold/20">
                <Play fill="currentColor" className="w-4 h-4" /> চ্যানেলগুলো দেখুন
              </Link>
              <Link href="/bivag/%E0%A6%AB%E0%A6%BF%E0%A6%AB%E0%A6%BE%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%95%E0%A6%BE%E0%A6%AA" className="bg-brand-surface border border-white/10 hover:border-brand-gold/50 text-white px-6 py-2.5 rounded-md font-bold text-sm flex items-center gap-2 transition-colors shadow-lg">
                <Globe className="w-4 h-4 text-brand-gold" /> FIFA World Cup
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="w-full space-y-10 lg:space-y-12">
        
        {/* Horizontal Scroll Section: FIFA */}
        {fifaChannels.length > 0 && (
          <section className="pl-4 md:pl-8">
            <div className="flex justify-between items-end mb-4 pr-4 md:pr-8">
              <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2 tracking-tight">
                <Globe className="w-5 h-5 text-brand-gold" /> FIFA World Cup
              </h3>
              <Link href="/bivag/%E0%A6%AB%E0%A6%BF%E0%A6%AB%E0%A6%BE%20%E0%A6%AC%E0%A6%BF%E0%A6%B6%E0%A7%8D%E0%A6%AC%E0%A6%95%E0%A6%BE%E0%A6%AA" className="text-xs font-medium text-white/50 hover:text-brand-gold transition-colors uppercase tracking-wider">সব দেখুন</Link>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x pb-4 pr-4 md:pr-8">
              {fifaChannels.map(channel => (
                <div key={channel.id} className="snap-start shrink-0 w-[160px] md:w-[220px]">
                  <ChannelCard channel={channel} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Horizontal Scroll Section: Trending */}
        <section className="pl-4 md:pl-8">
          <div className="flex justify-between items-end mb-4 pr-4 md:pr-8">
            <h3 className="text-xl md:text-2xl font-bold text-brand-gold flex items-center gap-2 tracking-tight">
              <TrendingUp className="w-5 h-5 text-brand-gold-muted" /> জনপ্রিয় চ্যানেল
            </h3>
            <Link href="/bivag" className="text-xs font-medium text-white/50 hover:text-brand-gold transition-colors uppercase tracking-wider">সব দেখুন</Link>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x pb-4 pr-4 md:pr-8">
            {popularChannels.map(channel => (
              <div key={channel.id} className="snap-start shrink-0 w-[160px] md:w-[220px]">
                <ChannelCard channel={channel} />
              </div>
            ))}
          </div>
        </section>

        {/* Horizontal Scroll Section: Sports */}
        {sportsChannels.length > 0 && (
          <section className="pl-4 md:pl-8">
            <div className="flex justify-between items-end mb-4 pr-4 md:pr-8">
              <h3 className="text-xl md:text-2xl font-bold text-brand-gold flex items-center gap-2 tracking-tight">
                <Trophy className="w-5 h-5 text-brand-gold-muted" /> লাইভ খেলা
              </h3>
            </div>
            <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x pb-4 pr-4 md:pr-8">
              {sportsChannels.map(channel => (
                <div key={channel.id} className="snap-start shrink-0 w-[160px] md:w-[220px]">
                  <ChannelCard channel={channel} />
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Horizontal Scroll Section: Recent */}
        <section className="pl-4 md:pl-8">
          <div className="flex justify-between items-end mb-4 pr-4 md:pr-8">
            <h3 className="text-xl md:text-2xl font-bold text-white flex items-center gap-2 tracking-tight">
              <Sparkles className="w-5 h-5 text-brand-gold-muted" /> সর্বশেষ যুক্ত হয়েছে
            </h3>
          </div>
          <div className="flex gap-4 overflow-x-auto scrollbar-hide snap-x pb-4 pr-4 md:pr-8">
            {recentChannels.map(channel => (
              <div key={channel.id} className="snap-start shrink-0 w-[160px] md:w-[220px]">
                <ChannelCard channel={channel} />
              </div>
            ))}
          </div>
        </section>

      </div>
    </div>
  );
}
