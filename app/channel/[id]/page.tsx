'use client';

import { useChannels } from '@/context/ChannelContext';
import VideoPlayer from '@/components/VideoPlayer';
import ChannelCard from '@/components/ChannelCard';
import { notFound } from 'next/navigation';
import { Info, Share2, Heart, Flag } from 'lucide-react';
import { use } from 'react';

export default function ChannelPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = use(params);
  const { channels } = useChannels();
  const channel = channels.find(c => c.id === resolvedParams.id);
  
  if (!channel) {
    notFound();
  }

  const relatedChannels = channels.filter(c => c.category === channel.category && c.id !== channel.id).slice(0, 4);

  return (
    <div className="w-full flex-1 md:py-8 lg:max-w-7xl lg:mx-auto">
      <div className="flex flex-col lg:grid lg:grid-cols-3 gap-0 md:gap-8 lg:px-8">
        
        {/* Main Player Area defaults to full bleed edge-to-edge on mobile */}
        <div className="lg:col-span-2 space-y-4 md:space-y-6">
          <div className="w-full shadow-2xl bg-black md:rounded-xl overflow-hidden border-b md:border border-white/5">
              <VideoPlayer src={channel.url} />
          </div>
          
          <div className="px-4 md:px-0">
            <div className="bg-brand-surface border border-white/5 p-5 sm:p-6 rounded-xl">
              <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                <div>
                  <h1 className="text-2xl sm:text-3xl font-bold text-white mb-2">{channel.name}</h1>
                  <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs sm:text-sm text-brand-text/50">
                    <span className="bg-brand-gold/10 text-brand-gold border border-brand-gold/20 px-2 py-0.5 rounded font-medium">
                      {channel.category}
                    </span>
                    <span>{channel.country}</span>
                    {channel.language && <span>{channel.language}</span>}
                  </div>
                </div>

                <div className="flex gap-2">
                  <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-gold/20 hover:text-brand-gold flex items-center justify-center transition-colors">
                    <Heart className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-brand-gold/20 hover:text-brand-gold flex items-center justify-center transition-colors">
                    <Share2 className="w-5 h-5" />
                  </button>
                  <button className="w-10 h-10 rounded-full bg-white/5 hover:bg-red-500/20 hover:text-red-500 flex items-center justify-center transition-colors">
                    <Flag className="w-5 h-5" />
                  </button>
                </div>
              </div>
              
              <div className="mt-6 pt-6 border-t border-white/5 text-brand-text/70 text-sm leading-relaxed">
                <p>
                  {channel.name} সরাসরি সম্প্রচার উপভোগ করুন। এই চ্যানেলটি মূলত {channel.category} ভিত্তিক অনুষ্ঠান প্রচার করে থাকে। এটি {channel.country} থেকে সম্প্রচারিত হয়।
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Sidebar Info & Related channels */}
        <div className="px-4 md:px-0 space-y-6 mt-6 lg:mt-0 pb-8 cursor-default">
          <div className="bg-brand-surface border border-white/5 p-6 rounded-xl">
            <h3 className="font-bold text-lg mb-4 flex items-center gap-2 text-brand-gold">
              <Info className="w-5 h-5 text-brand-gold" />
              চ্যানেলের তথ্য
            </h3>
            <ul className="space-y-3 text-sm flex flex-col">
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-text/50">নাম</span>
                <span className="text-white font-medium">{channel.name}</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-text/50">বিভাগ</span>
                <span className="text-white font-medium">{channel.category}</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-text/50">দেশ</span>
                <span className="text-white font-medium">{channel.country}</span>
              </li>
              <li className="flex justify-between border-b border-white/5 pb-2">
                <span className="text-brand-text/50">ভাষা</span>
                <span className="text-white font-medium">{channel.language || 'অজানা'}</span>
              </li>
              <li className="flex justify-between pt-1">
                <span className="text-brand-text/50">স্ট্যাটাস</span>
                <span className="text-red-500 font-bold flex items-center gap-1.5"><span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"/> লাইভ</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-bold text-lg mb-4 text-brand-gold flex items-center gap-2">একই ধরনের চ্যানেল</h3>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-2 gap-4">
              {relatedChannels.map(c => (
                <ChannelCard key={c.id} channel={c} />
              ))}
              {relatedChannels.length === 0 && (
                <p className="text-sm text-brand-text/50 col-span-full py-4 text-center bg-white/5 rounded-lg border border-white/5">কোনো চ্যানেল পাওয়া যায়নি।</p>
              )}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}
