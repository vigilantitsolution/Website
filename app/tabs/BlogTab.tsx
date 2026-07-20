'use client';
import React, { useEffect } from 'react';
import { ShieldAlert, ChevronRight, Bookmark } from 'lucide-react';
import { ZONES_DATA } from '../../lib/zonesData';

// Fixed: layout null guard, removed resolveDirectImageUrl, ZONES_DATA imported, setSelectedZoneDetail added
export default function BlogTab(p: any) {
  const { layout, selectedBlogId, setSelectedBlogId, setSelectedZoneDetail, setActiveTab } = p;

  const blogs: any[] = layout?.blogs || [];
  const activeBlog = blogs.find((b: any) => b.id === selectedBlogId) || blogs[0];

  if (blogs.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center p-12 text-center text-gray-500 font-orbitron">
        <ShieldAlert className="w-12 h-12 mb-3 text-pink-500 animate-pulse" />
        <span>NO INSIGHTS AVAILABLE IN SECURE LEDGER</span>
      </div>
    );
  }

  // Auto-select first blog — must be in useEffect, NOT during render
  useEffect(() => {
    if (!selectedBlogId && activeBlog?.id) {
      setSelectedBlogId(activeBlog.id);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeBlog?.id]);

  const blogImages: string[] = activeBlog?.images?.length > 0 ? activeBlog.images : [
    "https://images.unsplash.com/photo-1518770660439-4636190af475?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1460925895917-afdab827c52f?q=80&w=800&auto=format&fit=crop",
    "https://images.unsplash.com/photo-1558494949-ef010cbdcc31?q=80&w=800&auto=format&fit=crop",
  ];

  const renderRichContent = (text: string) => {
    if (!text) return null;
    const keywordMap: Record<string, string> = {
      "Property Management System": "Z-01", "PMS": "Z-01",
      "Point of Sale": "Z-06", "POS": "Z-06",
      "Food & Beverage": "Z-07", "F&B": "Z-07",
      "HR MANAGEMENT": "Z-16", "HR": "Z-16",
      "Accounting": "Z-11", "ERP": "Z-11",
      "Procurement": "Z-13", "Inventory": "Z-12", "Analytics": "Z-24",
      "AGI Web Builder": "Z-31", "Miracle AGI Web Builder": "Z-31",
      "Z-31": "Z-31", "DALL-E 3": "Z-31", "Miracle Pro": "Z-31",
    };
    let formatted = text;
    const sortedKeywords = Object.keys(keywordMap).sort((a, b) => b.length - a.length);
    sortedKeywords.forEach((keyword) => {
      const code = keywordMap[keyword];
      const regex = new RegExp(`\\b(${keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')})\\b`, "gi");
      formatted = formatted.replace(regex, `<a href="#" data-zone="${code}" class="text-cyan-400 hover:text-cyan-300 underline font-semibold transition-colors">$1</a>`);
    });
    return (
      <div
        className="space-y-4 leading-relaxed"
        dangerouslySetInnerHTML={{ __html: formatted }}
        onClick={(e) => {
          const target = e.target as HTMLElement;
          if (target.tagName === "A" && target.getAttribute("data-zone")) {
            e.preventDefault();
            const zoneCode = target.getAttribute("data-zone");
            const zone = ZONES_DATA.find((z: any) => z.code === zoneCode);
            if (zone && setSelectedZoneDetail) {
              setSelectedZoneDetail(zone);
              setActiveTab?.("solutions");
            }
          }
        }}
      />
    );
  };

  return (
    <div className="flex flex-col @lg:flex-row gap-6 items-stretch animate-in fade-in duration-300 text-left">

      {/* Left: Blog List + Active Blog Reader */}
      <div className="w-full @lg:w-3/4 flex flex-col @md:flex-row gap-6">

        {/* Blog List Sidebar */}
        <div className="w-full @md:w-1/3 flex flex-col gap-2 max-h-[72vh] overflow-y-auto pr-1">
          <div className="text-[10px] font-orbitron font-bold text-gray-500 uppercase tracking-widest px-2 py-1 flex items-center gap-2">
            <Bookmark className="w-3 h-3" /> INSIGHTS JOURNAL
          </div>
          {blogs.map((b: any) => (
            <button
              key={b.id}
              onClick={() => setSelectedBlogId(b.id)}
              className={`w-full p-4 rounded-xl border text-left transition-all duration-300 cursor-pointer ${
                activeBlog?.id === b.id
                  ? "bg-cyan-500/10 border-cyan-400/40 shadow-[0_0_12px_rgba(6,182,212,0.1)]"
                  : "bg-black/40 border-white/5 hover:border-gray-700 hover:bg-black/60"
              }`}
            >
              <span className="text-[9px] font-orbitron text-cyan-400 font-bold block mb-1 uppercase tracking-widest">{b.category}</span>
              <span className="text-xs font-bold font-orbitron text-white line-clamp-2 leading-snug">{b.title}</span>
              <span className="text-[8px] text-gray-500 block font-mono mt-2">{b.publishedDate}</span>
            </button>
          ))}
        </div>

        {/* Active Blog Content */}
        <div className="w-full @md:w-2/3 bg-black/40 border border-white/5 rounded-2xl p-6 @md:p-8 flex flex-col justify-between min-h-[60vh] relative overflow-hidden">
          {activeBlog && (
            <>
              <div className="space-y-4">
                <div className="flex items-center gap-2.5">
                  <span className="text-[10px] font-orbitron font-bold bg-cyan-500/10 text-cyan-300 border border-cyan-400/30 px-2 py-0.5 rounded tracking-widest">
                    {activeBlog.category?.toUpperCase()}
                  </span>
                  <span className="text-[9px] font-mono text-gray-500">{activeBlog.publishedDate}</span>
                </div>
                <h1 className="text-xl @md:text-3xl font-extrabold font-orbitron text-white leading-snug">{activeBlog.title}</h1>
                <div className="h-px bg-white/10 w-full" />
                <div className="text-gray-300 text-xs @md:text-sm leading-relaxed font-sans max-h-[50vh] overflow-y-auto pr-1">
                  {renderRichContent(activeBlog.content)}
                </div>
              </div>
              <div className="mt-8 pt-4 border-t border-white/5 flex flex-wrap gap-4 justify-between items-center text-[10px] font-orbitron tracking-widest uppercase text-gray-500 shrink-0">
                <div className="flex items-center gap-3">
                  <span>Share:</span>
                  <a href={`https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors font-bold">LINKEDIN</a>
                  <span>•</span>
                  <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors font-bold">FACEBOOK</a>
                  <span>•</span>
                  <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(typeof window !== "undefined" ? window.location.href : "")}`} target="_blank" rel="noopener noreferrer" className="text-gray-400 hover:text-cyan-400 transition-colors font-bold">TWITTER</a>
                </div>
                <span className="font-mono text-[9px] text-gray-600">SECURE SOURCE VERIFIED</span>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Right: Image Marquee */}
      <div className="w-full @lg:w-1/4 bg-black/30 rounded-2xl relative h-[300px] @lg:h-auto overflow-hidden min-h-[400px] group border border-white/5 shadow-inner">
        <div className="absolute inset-x-0 top-0 h-16 bg-gradient-to-b from-black via-black/40 to-transparent z-10 pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black via-black/40 to-transparent z-10 pointer-events-none" />
        <div className="relative w-full h-full flex flex-col items-center justify-center overflow-hidden">
          <div className="absolute w-full animate-[marquee-vertical_40s_linear_infinite] group-hover:[animation-play-state:paused] flex flex-col pt-4">
            {[...blogImages, ...blogImages, ...blogImages].map((url: string, i: number) => (
              <div key={i} className="w-full h-[180px] p-2 shrink-0">
                <img
                  src={url}
                  alt="Blog Visual"
                  className="w-full h-full object-cover rounded-xl border border-white/10 opacity-70 group-hover:opacity-100 transition-all duration-300"
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </div>
            ))}
          </div>
        </div>
      </div>

    </div>
  );
}
