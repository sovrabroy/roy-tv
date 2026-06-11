'use client';

import { Channel } from '@/lib/data';
import Link from 'next/link';
import { Play } from 'lucide-react';
import Image from 'next/image';

interface ChannelCardProps {
  channel: Channel;
}

export default function ChannelCard({ channel }: ChannelCardProps) {
  return (
    <Link href={`/channel/${channel.id}`} className="block w-full">
      <div className="flex flex-col gap-2 w-full group cursor-pointer">
        <div className="aspect-[16/9] relative rounded-xl overflow-hidden bg-brand-surface shadow-lg border border-white/5 group-hover:border-brand-gold-muted/50 group-hover:shadow-[0_0_15px_rgba(255,215,0,0.15)] transition-all duration-300">
          
          {/* Background Mock Image */}
          <Image 
            src={channel.logo}
            alt={channel.name}
            fill
            className="object-cover opacity-60 group-hover:opacity-100 transition-opacity duration-500"
            referrerPolicy="no-referrer"
          />

          {/* Dark Gradient Overlay for perfect text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-black via-black/40 to-transparent pointer-events-none" />
          
          {/* Live Top Badge */}
          <div className="absolute top-2 right-2 z-20">
            <span className="bg-red-600/90 backdrop-blur text-white text-[9px] sm:text-[10px] font-extrabold px-1.5 py-0.5 rounded shadow-sm flex items-center gap-1 uppercase tracking-widest">
              <span className="w-1.5 h-1.5 bg-white rounded-full animate-pulse" /> LIVE
            </span>
          </div>
          
          {/* Explicit Channel Name rendering IN the thumbnail */}
          <div className="absolute bottom-2 left-2 right-2 z-20 flex flex-col justify-end">
            {channel.category && (
              <span className="text-[9px] text-brand-gold font-semibold uppercase tracking-wider mb-0.5">
                {channel.category}
              </span>
            )}
            <h3 className="text-sm md:text-base font-bold text-white leading-tight drop-shadow-md line-clamp-2 group-hover:text-brand-gold transition-colors">
              {channel.name}
            </h3>
          </div>

          {/* Hover Play Button Overlay */}
          <div className="absolute inset-0 bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center z-10 backdrop-blur-[2px]">
            <div className="w-12 h-12 rounded-full bg-brand-gold/90 text-black flex items-center justify-center pl-1 shadow-[0_0_20px_rgba(255,215,0,0.4)] scale-90 group-hover:scale-100 transition-transform duration-300">
              <Play fill="currentColor" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
