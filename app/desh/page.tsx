'use client';

import { useChannels } from '@/context/ChannelContext';
import { countries } from '@/lib/data';
import ChannelCard from '@/components/ChannelCard';
import Link from 'next/link';
import { use } from 'react';

export default function CountryPage({ params }: { params: Promise<{ id?: string }> }) {
  const resolvedParams = use(params);
  const decodedId = resolvedParams.id ? decodeURIComponent(resolvedParams.id) : null;
  const { channels } = useChannels();
  
  const filteredChannels = decodedId 
    ? channels.filter(c => c.country === decodedId)
    : channels;

  const currentCountry = decodedId || 'সকল দেশ';

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-1">
      {/* Country Nav */}
      <div className="flex items-center gap-2 overflow-x-auto pb-4 mb-8 scrollbar-hide">
        <Link 
          href="/desh"
          className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors ${!decodedId ? 'bg-brand-gold text-black' : 'bg-brand-surface border border-brand-gold-muted/30 text-brand-text hover:text-brand-gold hover:border-brand-gold-muted/60'}`}
        >
          সকল
        </Link>
        {countries.map(country => (
          <Link 
            key={country}
            href={`/desh/${encodeURIComponent(country)}`}
            className={`whitespace-nowrap px-4 py-2 rounded-full text-sm font-bold transition-colors ${country === decodedId ? 'bg-brand-gold text-black' : 'bg-brand-surface border border-brand-gold-muted/30 text-brand-text hover:text-brand-gold hover:border-brand-gold-muted/60'}`}
          >
            {country}
          </Link>
        ))}
      </div>

      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3 text-brand-gold">
          {currentCountry}
        </h1>
        <p className="text-brand-text/50 mt-2 text-sm font-medium">
          {filteredChannels.length} টি চ্যানেল পাওয়া গেছে
        </p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-4">
        {filteredChannels.map(channel => (
          <ChannelCard key={channel.id} channel={channel} />
        ))}
      </div>

      {filteredChannels.length === 0 && (
        <div className="py-20 text-center bg-brand-surface rounded-xl border border-white/5">
          <p className="text-brand-text/50">এই দেশের কোনো চ্যানেল পাওয়া যায়নি।</p>
        </div>
      )}
    </div>
  );
}
