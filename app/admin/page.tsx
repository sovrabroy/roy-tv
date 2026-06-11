'use client';

import { useState } from 'react';
import { useChannels } from '@/context/ChannelContext';
import { categories, countries, Channel } from '@/lib/data';
import { Plus, Edit, Trash2, Settings, Tv, LayoutList, Globe, Lock, X, Check } from 'lucide-react';

export default function AdminPage() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  const [activeTab, setActiveTab] = useState('channels');
  const { channels, addChannel, deleteChannel, updateChannel } = useChannels();
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  
  // Form state
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newName, setNewName] = useState('');
  const [newLogo, setNewLogo] = useState('');
  const [newUrl, setNewUrl] = useState('');
  const [newCategory, setNewCategory] = useState(categories[0]);
  const [newCountry, setNewCountry] = useState(countries[0]);
  const [newLanguage, setNewLanguage] = useState('Bengali');

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === '12135') {
      setIsAuthenticated(true);
      setError('');
    } else {
      setError('ভুল পাসওয়ার্ড! আবার চেষ্টা করুন।');
    }
  };

  const handleAddOrEditChannel = (e: React.FormEvent) => {
    e.preventDefault();
    const id = editingId || newName.toLowerCase().replace(/[^a-z0-9]+/g, '-');
    const channel: Channel = {
      id: id || Date.now().toString(),
      name: newName,
      logo: newLogo,
      category: newCategory,
      country: newCountry,
      url: newUrl,
      language: newLanguage,
    };
    
    if (editingId) {
      updateChannel(editingId, channel);
    } else {
      addChannel(channel);
    }
    
    closeModal();
  };

  const openAddModal = () => {
    setEditingId(null);
    setNewName('');
    setNewLogo('');
    setNewUrl('');
    setNewCategory(categories[0]);
    setNewCountry(countries[0]);
    setIsAddModalOpen(true);
  };
  
  const openEditModal = (channel: Channel) => {
    setEditingId(channel.id);
    setNewName(channel.name);
    setNewLogo(channel.logo || '');
    setNewUrl(channel.url);
    setNewCategory(channel.category);
    setNewCountry(channel.country);
    setNewLanguage(channel.language || 'Bengali');
    setIsAddModalOpen(true);
  };

  const closeModal = () => {
    setIsAddModalOpen(false);
    setEditingId(null);
  };

  const handleDelete = (id: string) => {
    if (window.confirm('আপনি কি নিশ্চিত যে এই চ্যানেলটি ডিলিট করতে চান?')) {
      deleteChannel(id);
    }
  };

  if (!isAuthenticated) {
    return (
      <div className="flex flex-1 items-center justify-center p-4">
        <form onSubmit={handleLogin} className="bg-brand-surface border border-white/5 p-8 rounded-xl w-full max-w-sm shadow-2xl">
          <div className="text-center mb-6">
            <div className="w-16 h-16 bg-brand-gold/10 rounded-full flex items-center justify-center mx-auto mb-4 border border-brand-gold/20">
              <Lock className="w-8 h-8 text-brand-gold" />
            </div>
            <h1 className="text-2xl font-bold text-white">অ্যাডমিন অ্যাক্সেস</h1>
            <p className="text-sm text-brand-text/50 mt-1">প্যানেলে প্রবেশ করতে পাসওয়ার্ড দিন</p>
          </div>
          
          <div className="space-y-4">
            <div>
              <input 
                type="password" 
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="পাসওয়ার্ড..."
                className="w-full bg-black/50 border border-white/10 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-brand-gold transition-colors"
                autoFocus
              />
            </div>
            {error && <p className="text-red-500 text-sm font-medium text-center">{error}</p>}
            <button 
              type="submit"
              className="w-full bg-brand-gold hover:bg-brand-gold-muted text-black font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2"
            >
              প্রবেশ করুন <Check className="w-4 h-4" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 md:px-8 py-8 w-full flex-1">
      <div className="mb-8">
        <h1 className="text-3xl font-bold flex items-center gap-3 text-brand-gold text-transparent bg-clip-text bg-gradient-to-r from-brand-gold to-brand-gold-dark">
          <Settings className="w-8 h-8 text-brand-gold" />
          অ্যাডমিন প্যানেল
        </h1>
        <p className="text-brand-text/50 mt-2 text-sm">চ্যানেল, বিভাগ এবং সেটিংস পরিচালনা করুন</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Admin Sidebar */}
        <div className="lg:col-span-1 space-y-2">
          <button 
            onClick={() => setActiveTab('channels')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'channels' ? 'bg-brand-gold text-black' : 'bg-brand-surface border border-white/5 text-brand-text hover:border-brand-gold-muted/30'}`}
          >
            <Tv className="w-5 h-5" />
            চ্যানেল পরিচালনা
          </button>
          <button 
            onClick={() => setActiveTab('categories')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'categories' ? 'bg-brand-gold text-black' : 'bg-brand-surface border border-white/5 text-brand-text hover:border-brand-gold-muted/30'}`}
          >
            <LayoutList className="w-5 h-5" />
            বিভাগ (শুধু দেখা যাবে)
          </button>
          <button 
            onClick={() => setActiveTab('countries')}
            className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-bold transition-colors ${activeTab === 'countries' ? 'bg-brand-gold text-black' : 'bg-brand-surface border border-white/5 text-brand-text hover:border-brand-gold-muted/30'}`}
          >
            <Globe className="w-5 h-5" />
            দেশ (শুধু দেখা যাবে)
          </button>
        </div>

        {/* Content Area */}
        <div className="lg:col-span-3">
          {activeTab === 'channels' && (
            <div className="bg-brand-surface border border-white/5 rounded-xl p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-xl font-bold text-brand-gold">সকল চ্যানেল ({channels.length})</h2>
                <button 
                  onClick={openAddModal}
                  className="flex items-center gap-2 bg-brand-gold hover:bg-brand-gold-muted text-black px-4 py-2 rounded-lg text-sm font-bold transition-colors"
                >
                  <Plus className="w-4 h-4" />
                  নতুন চ্যানেল
                </button>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-black/50 text-brand-text/50 border-b border-white/10 uppercase tracking-wider text-[10px] font-bold">
                    <tr>
                      <th className="p-3">লোগো</th>
                      <th className="p-3">নাম</th>
                      <th className="p-3">বিভাগ</th>
                      <th className="p-3">অ্যাকশন</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {channels.map((channel, i) => (
                      <tr key={`${channel.id}-${i}`} className="hover:bg-brand-surface-light border-l-2 border-transparent hover:border-brand-gold transition-all">
                        <td className="p-3">
                          <img src={channel.logo} alt="" className="w-10 h-10 rounded object-contain bg-black/50 p-1 border border-white/5" />
                        </td>
                        <td className="p-3 font-medium text-white">{channel.name}</td>
                        <td className="p-3 text-brand-text/50">{channel.category}</td>
                        <td className="p-3">
                          <div className="flex items-center gap-2">
                            <button 
                              onClick={() => openEditModal(channel)}
                              className="p-2 bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 rounded-lg transition-colors border border-blue-500/10"
                            >
                              <Edit className="w-4 h-4" />
                            </button>
                            <button 
                              onClick={() => handleDelete(channel.id)}
                              className="p-2 bg-red-500/10 text-red-500 hover:bg-red-500/20 rounded-lg transition-colors border border-red-500/10"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'categories' && (
            <div className="bg-brand-surface border border-white/5 rounded-xl p-6">
              <h2 className="text-xl font-bold text-brand-gold mb-6">সকল বিভাগ</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {categories.map(cat => (
                  <div key={cat} className="bg-black/50 border border-white/5 p-4 rounded-lg items-center justify-between group hover:border-brand-gold-muted/30 transition-all text-center font-bold">
                    {cat}
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'countries' && (
            <div className="bg-brand-surface border border-white/5 rounded-xl p-6">
              <h2 className="text-xl font-bold text-brand-gold mb-6">সকল দেশ</h2>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {countries.map(c => (
                  <div key={c} className="bg-black/50 border border-white/5 p-4 rounded-lg items-center justify-between group hover:border-brand-gold-muted/30 transition-all text-center font-bold">
                    {c}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>

      {isAddModalOpen && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center p-4 z-50">
          <div className="bg-brand-surface border border-white/10 p-6 rounded-xl w-full max-w-lg shadow-2xl">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-brand-gold">
                {editingId ? 'চ্যানেল এডিট করুন' : 'নতুন চ্যানেল যোগ করুন'}
              </h2>
              <button onClick={closeModal} className="text-white/50 hover:text-white">
                <X className="w-6 h-6" />
              </button>
            </div>
            
            <form onSubmit={handleAddOrEditChannel} className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-brand-text/70 mb-1">চ্যানেলের নাম</label>
                <input required type="text" value={newName} onChange={e => setNewName(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-gold" placeholder="যেমন: GTV" />
              </div>
              
              <div>
                <label className="block text-sm font-medium text-brand-text/70 mb-1">লোগো URL (লিঙ্ক)</label>
                <input required type="text" value={newLogo} onChange={e => setNewLogo(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-gold" placeholder="https://..." />
              </div>

              <div>
                <label className="block text-sm font-medium text-brand-text/70 mb-1">M3U8 স্ট্রিম লিঙ্ক (URL)</label>
                <input required type="url" value={newUrl} onChange={e => setNewUrl(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-gold" placeholder="https://.../stream.m3u8" />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-brand-text/70 mb-1">বিভাগ</label>
                  <select value={newCategory} onChange={e => setNewCategory(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-gold">
                    {categories.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-brand-text/70 mb-1">দেশ</label>
                  <select value={newCountry} onChange={e => setNewCountry(e.target.value)} className="w-full bg-black/50 border border-white/10 rounded-lg px-3 py-2 text-white focus:outline-none focus:border-brand-gold">
                    {countries.map(c => <option key={c} value={c}>{c}</option>)}
                  </select>
                </div>
              </div>

              <button type="submit" className="w-full mt-4 bg-brand-gold hover:bg-brand-gold-muted text-black font-bold py-3 px-4 rounded-lg transition-colors flex items-center justify-center gap-2">
                {editingId ? 'সংরক্ষণ করুন' : 'যোগ করুন'}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
