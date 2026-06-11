'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';
import { channels as initialChannels, Channel } from '@/lib/data';

type ChannelContextType = {
  channels: Channel[];
  addChannel: (channel: Channel) => void;
  updateChannel: (id: string, updatedChannel: Channel) => void;
  deleteChannel: (id: string) => void;
};

const ChannelContext = createContext<ChannelContextType | undefined>(undefined);

export function ChannelProvider({ children }: { children: React.ReactNode }) {
  const [channels, setChannels] = useState<Channel[]>(initialChannels);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    const saved = localStorage.getItem('custom_channels');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        if (parsed && Array.isArray(parsed) && parsed.length > 0) {
          setChannels(parsed);
        }
      } catch (e) {
        console.error("Failed to parse channels from local storage", e);
      }
    }
  }, []);

  const saveChannels = (newChannels: Channel[]) => {
    setChannels(newChannels);
    localStorage.setItem('custom_channels', JSON.stringify(newChannels));
  };

  const addChannel = (channel: Channel) => {
    saveChannels([channel, ...channels]);
  };

  const updateChannel = (id: string, updatedChannel: Channel) => {
    saveChannels(channels.map(c => c.id === id ? updatedChannel : c));
  };

  const deleteChannel = (id: string) => {
    saveChannels(channels.filter(c => c.id !== id));
  };

  // Return provider with children
  return (
    <ChannelContext.Provider value={{ channels: isMounted ? channels : initialChannels, addChannel, updateChannel, deleteChannel }}>
      {children}
    </ChannelContext.Provider>
  );
}

export function useChannels() {
  const context = useContext(ChannelContext);
  if (!context) {
    throw new Error('useChannels must be used within a ChannelProvider');
  }
  return context;
}
