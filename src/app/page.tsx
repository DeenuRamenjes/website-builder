"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Plus, Layout, Settings, Trash2, ExternalLink, Sparkles, Globe, Clock, LogOut } from "lucide-react";
import { api } from "@/lib/api";
import { useAuth } from "@/context/AuthContext";

interface Website {
  _id: string;
  name: string;
  slug: string;
  updatedAt: string;
  pageCount?: number;
  thumbnail?: string;
}

export default function Dashboard() {
  const [sites, setSites] = useState<Website[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [newSiteName, setNewSiteName] = useState("");
  const [newSiteSlug, setNewSiteSlug] = useState("");
  const router = useRouter();
  const { user, logout } = useAuth();

  useEffect(() => {
    fetchSites();
  }, []);

  const fetchSites = async () => {
    try {
      const data = await api.getWebsites();
      setSites(data);
    } catch (error) {
      console.error("Failed to fetch sites", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleCreateSite = async () => {
    if (!newSiteName || !newSiteSlug) return;

    try {
      const newSite = await api.createWebsite(newSiteName, newSiteSlug);

      // Create default Home page
      await api.createPage(newSite._id, "Home", "index");

      setSites([newSite, ...sites]);
      setShowCreateModal(false);
      setNewSiteName("");
      setNewSiteSlug("");
      router.push(`/editor/${newSite._id}`);
    } catch (error) {
      console.error("Failed to create site", error);
    }
  };

  const deleteSite = async (id: string, e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (confirm("Are you sure you want to delete this website? All pages and data will be lost.")) {
      try {
        await api.deleteWebsite(id);
        setSites(sites.filter(s => s._id !== id));
      } catch (error) {
        console.error("Failed to delete site", error);
      }
    }
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-zinc-950 flex items-center justify-center">
        <div className="animate-pulse text-violet-500 font-bold">Loading Dashboard...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-950 text-white selection:bg-violet-500/30">
      {/* Header */}
      <header className="h-20 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-xl sticky top-0 z-10 px-8 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-violet-500 to-fuchsia-500 flex items-center justify-center shadow-lg shadow-violet-500/25">
            <Sparkles className="w-5 h-5 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold">PageCraft</h1>
            <p className="text-xs text-zinc-500 font-medium">Dashboard</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 px-5 py-2.5 bg-violet-600 hover:bg-violet-500 text-white rounded-xl font-semibold text-sm transition-all duration-300 shadow-lg shadow-violet-500/20 active:scale-95"
          >
            <Plus size={18} strokeWidth={2.5} />
            New Website
          </button>

          <div className="flex items-center gap-3 border-l border-zinc-800 pl-6 text-zinc-400">
            <div className="text-right hidden sm:block">
              <p className="text-sm font-bold text-white leading-tight">{user?.name}</p>
              <p className="text-[10px] uppercase tracking-tighter font-black opacity-50">Creator</p>
            </div>
            <div className="group relative">
              <button className="w-10 h-10 rounded-full bg-zinc-800 border border-zinc-700 flex items-center justify-center overflow-hidden transition-all group-hover:border-violet-500">
                <img src={user?.avatar} alt="Avatar" className="w-full h-full object-cover" />
              </button>
              <div className="absolute right-0 top-full mt-2 w-48 bg-zinc-900 border border-zinc-800 rounded-2xl p-2 shadow-2xl opacity-0 translate-y-2 pointer-events-none group-hover:opacity-100 group-hover:translate-y-0 group-hover:pointer-events-auto transition-all z-50">
                <button
                  onClick={logout}
                  className="w-full flex items-center gap-2 px-4 py-3 text-rose-400 hover:bg-rose-400/10 rounded-xl transition-colors font-medium text-sm"
                >
                  <LogOut size={16} />
                  Log out
                </button>
              </div>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-8 py-12">
        <div className="flex flex-col gap-10">
          <section>
            <div className="flex items-center justify-between mb-8">
              <div className="flex items-center gap-3">
                <Layout className="text-violet-500" size={24} />
                <h2 className="text-2xl font-bold tracking-tight text-zinc-100">Your Websites</h2>
              </div>
              <div className="px-4 py-1.5 bg-zinc-900 border border-zinc-800 rounded-full text-xs font-medium text-zinc-400">
                {sites.length} {sites.length === 1 ? 'Site' : 'Sites'}
              </div>
            </div>

            {sites.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 border-2 border-dashed border-zinc-800 rounded-3xl bg-zinc-900/20">
                <Plus size={40} className="text-zinc-700 mb-4" />
                <h3 className="text-zinc-300 font-medium text-lg">No websites yet</h3>
                <p className="text-zinc-500 text-sm mt-1 mb-8">Start your first project in seconds.</p>
                <button
                  onClick={() => setShowCreateModal(true)}
                  className="px-6 py-2 bg-zinc-800 hover:bg-zinc-700 text-white rounded-lg text-sm transition-colors border border-zinc-700"
                >
                  Create Website
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {sites.map((site) => (
                  <Link
                    key={site._id}
                    href={`/editor/${site._id}`}
                    className="group relative bg-zinc-900/50 border border-zinc-800 rounded-3xl overflow-hidden hover:border-violet-500/50 hover:bg-zinc-900 transition-all duration-300 shadow-xl hover:shadow-violet-500/5"
                  >
                    <div className="aspect-[16/10] bg-zinc-800 relative overflow-hidden">
                      {site.thumbnail ? (
                        <img src={site.thumbnail} alt={site.name} className="w-full h-full object-cover" />
                      ) : (
                        <div className="w-full h-full flex items-center justify-center bg-gradient-to-br from-zinc-800 to-zinc-900">
                          <Layout size={48} className="text-zinc-700 opacity-50 group-hover:scale-110 transition-transform duration-500" />
                        </div>
                      )}
                      <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-3 backdrop-blur-[2px]">
                        <div className="p-3 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl text-white">
                          <ExternalLink size={20} />
                        </div>
                      </div>
                    </div>
                    <div className="p-6">
                      <div className="flex justify-between items-start mb-4">
                        <div>
                          <h3 className="font-bold text-lg text-zinc-100 group-hover:text-violet-400 transition-colors">{site.name}</h3>
                          <div className="flex items-center gap-2 text-zinc-500 text-xs mt-1">
                            <Globe size={12} />
                            <span>{site.slug}.pagecraft.io</span>
                          </div>
                        </div>
                        <button
                          onClick={(e) => deleteSite(site._id, e)}
                          className="p-2 text-zinc-600 hover:text-rose-400 hover:bg-rose-400/10 rounded-xl transition-all"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                      <div className="flex items-center justify-between pt-4 border-t border-zinc-800/50">
                        <div className="flex items-center gap-2 text-zinc-500 text-xs">
                          <Clock size={12} />
                          <span>Updated {new Date(site.updatedAt).toLocaleDateString()}</span>
                        </div>
                        <div className="px-3 py-1 bg-zinc-800/50 rounded-lg border border-zinc-700/50 text-[10px] font-bold text-zinc-400 uppercase tracking-wider">
                          Ready
                        </div>
                      </div>
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </section>
        </div>
      </main>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center px-4 bg-zinc-950/80 backdrop-blur-sm animate-in fade-in duration-300">
          <div className="bg-zinc-900 border border-zinc-800 w-full max-w-md rounded-[32px] p-8 shadow-2xl animate-in zoom-in-95 duration-300">
            <div className="flex items-center justify-between mb-8">
              <h2 className="text-xl font-bold">New Website</h2>
              <button
                onClick={() => setShowCreateModal(false)}
                className="text-zinc-500 hover:text-white transition-colors"
              >
                <Plus className="rotate-45" size={24} />
              </button>
            </div>

            <div className="space-y-6">
              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400 ml-1">Website Name</label>
                <input
                  type="text"
                  value={newSiteName}
                  onChange={(e) => setNewSiteName(e.target.value)}
                  placeholder="My Awesome Portfolio"
                  className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl px-5 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all shadow-inner"
                />
              </div>

              <div className="space-y-2">
                <label className="text-sm font-medium text-zinc-400 ml-1">Site Slug</label>
                <div className="relative">
                  <input
                    type="text"
                    value={newSiteSlug}
                    onChange={(e) => setNewSiteSlug(e.target.value)}
                    placeholder="my-portfolio"
                    className="w-full bg-zinc-800 border border-zinc-700 rounded-2xl pl-5 pr-32 py-4 text-white placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-violet-500/50 focus:border-violet-500 transition-all shadow-inner"
                  />
                  <div className="absolute right-4 top-1/2 -translate-y-1/2 px-2 py-1 bg-zinc-900 border border-zinc-700 rounded-lg text-[10px] font-bold text-zinc-500">
                    .pagecraft.io
                  </div>
                </div>
              </div>

              <button
                onClick={handleCreateSite}
                disabled={!newSiteName || !newSiteSlug}
                className="w-full py-4 bg-violet-600 hover:bg-violet-500 disabled:opacity-50 disabled:hover:bg-violet-600 text-white rounded-2xl font-bold transition-all duration-300 shadow-xl shadow-violet-600/20 active:scale-[0.98] mt-4"
              >
                Create & Edit
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
