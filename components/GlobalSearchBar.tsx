'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Search, X, Zap, ChevronRight } from 'lucide-react';
import { ZONES_DATA, ZoneDefinition } from '../lib/zonesData';

// ─── Global search index: all features + zone names + codes ──────────────────
interface SearchResult {
  zone: ZoneDefinition;
  matchedFeature: string | null;
  matchType: 'zone' | 'feature';
  relevance: number;
}

function buildSearchIndex(): { text: string; zone: ZoneDefinition; feature: string | null }[] {
  const index: { text: string; zone: ZoneDefinition; feature: string | null }[] = [];
  ZONES_DATA.forEach((zone) => {
    // Zone name + code as top-level entries
    index.push({ text: zone.name.toLowerCase(), zone, feature: null });
    index.push({ text: zone.code.toLowerCase(), zone, feature: null });
    index.push({ text: zone.pitch.toLowerCase(), zone, feature: null });
    // Each feature as an individual entry
    zone.features.forEach((feat) => {
      index.push({ text: feat.toLowerCase(), zone, feature: feat });
    });
  });
  return index;
}

const SEARCH_INDEX = buildSearchIndex();

function querySearch(q: string): SearchResult[] {
  if (!q || q.trim().length < 2) return [];
  const lower = q.toLowerCase().trim();
  const words = lower.split(/\s+/);
  const seen = new Set<string>();
  const results: SearchResult[] = [];

  SEARCH_INDEX.forEach(({ text, zone, feature }) => {
    // Score: exact match = 100, all words = 80, partial = 40
    let relevance = 0;
    if (text.includes(lower)) {
      relevance = text.startsWith(lower) ? 100 : 70;
    } else if (words.every((w) => text.includes(w))) {
      relevance = 80;
    } else if (words.some((w) => w.length > 2 && text.includes(w))) {
      relevance = 40;
    }
    if (relevance === 0) return;

    const key = `${zone.id}-${feature ?? '__zone__'}`;
    if (seen.has(key)) return;
    seen.add(key);

    results.push({
      zone,
      matchedFeature: feature,
      matchType: feature ? 'feature' : 'zone',
      relevance,
    });
  });

  return results.sort((a, b) => b.relevance - a.relevance).slice(0, 10);
}

function getCategoryColor(cat: string) {
  switch (cat) {
    case 'hospitality': return 'text-cyan-400 bg-cyan-500/10 border-cyan-400/20';
    case 'pos':         return 'text-pink-400 bg-pink-500/10 border-pink-400/20';
    case 'erp':         return 'text-emerald-400 bg-emerald-500/10 border-emerald-400/20';
    case 'ops':         return 'text-amber-400 bg-amber-500/10 border-amber-400/20';
    case 'admin':       return 'text-violet-400 bg-violet-500/10 border-violet-400/20';
    default:            return 'text-gray-400 bg-gray-500/10 border-gray-400/20';
  }
}

interface Props {
  onZoneSelect: (zone: ZoneDefinition) => void;
}

export default function GlobalSearchBar({ onZoneSelect }: Props) {
  const [query, setQuery] = useState('');
  const [results, setResults] = useState<SearchResult[]>([]);
  const [isFocused, setIsFocused] = useState(false);
  const [activeIdx, setActiveIdx] = useState(-1);
  const inputRef = useRef<HTMLInputElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const r = querySearch(query);
    setResults(r);
    setActiveIdx(-1);
  }, [query]);

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (
        dropdownRef.current && !dropdownRef.current.contains(e.target as Node) &&
        inputRef.current && !inputRef.current.contains(e.target as Node)
      ) {
        setIsFocused(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const handleSelect = useCallback((res: SearchResult) => {
    onZoneSelect(res.zone);
    setQuery('');
    setIsFocused(false);
  }, [onZoneSelect]);

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (!results.length) return;
    if (e.key === 'ArrowDown') { e.preventDefault(); setActiveIdx((p) => Math.min(p + 1, results.length - 1)); }
    else if (e.key === 'ArrowUp') { e.preventDefault(); setActiveIdx((p) => Math.max(p - 1, 0)); }
    else if (e.key === 'Enter' && activeIdx >= 0) { handleSelect(results[activeIdx]); }
    else if (e.key === 'Escape') { setIsFocused(false); setQuery(''); }
  };

  const showDropdown = isFocused && query.length >= 2;

  return (
    <div className="relative w-full max-w-xs @sm:max-w-sm">
      {/* Input */}
      <div
        className={`flex items-center gap-2 px-3 py-2 rounded-xl border transition-all duration-300 ${
          isFocused
            ? 'border-cyan-400/60 bg-black/60 shadow-[0_0_16px_rgba(6,182,212,0.2)]'
            : 'border-white/10 bg-black/30 hover:border-white/20'
        }`}
      >
        <Search className="w-3.5 h-3.5 text-gray-400 shrink-0" />
        <input
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          onFocus={() => setIsFocused(true)}
          onKeyDown={handleKeyDown}
          placeholder="Search 108+ enterprise features..."
          className="bg-transparent text-[11px] font-sans text-white placeholder-gray-500 outline-none flex-1 min-w-0"
          autoComplete="off"
          spellCheck={false}
        />
        {query && (
          <button
            onClick={() => { setQuery(''); inputRef.current?.focus(); }}
            className="text-gray-500 hover:text-white transition-colors shrink-0"
          >
            <X className="w-3 h-3" />
          </button>
        )}
      </div>

      {/* Dropdown */}
      {showDropdown && (
        <div
          ref={dropdownRef}
          className="absolute top-full left-0 right-0 mt-2 bg-slate-950/98 border border-white/10 rounded-2xl shadow-2xl shadow-black/80 overflow-hidden z-[200] backdrop-blur-xl"
          style={{ maxHeight: '320px', overflowY: 'auto' }}
        >
          {results.length === 0 ? (
            <div className="px-4 py-6 text-center">
              <p className="text-xs text-gray-500 font-sans">No matching features found.</p>
              <p className="text-[10px] text-gray-600 mt-1">Try: "biometric", "payroll", "BOM", "fleet", "AGI"</p>
            </div>
          ) : (
            <>
              {/* Header count */}
              <div className="px-3 py-2 border-b border-white/5 flex items-center gap-2">
                <Zap className="w-3 h-3 text-cyan-400" />
                <span className="text-[9px] font-orbitron font-bold text-cyan-400 uppercase tracking-widest">
                  {results.length} enterprise matches
                </span>
              </div>

              {results.map((res, i) => {
                const catClass = getCategoryColor(res.zone.category);
                const isActive = i === activeIdx;
                return (
                  <button
                    key={`${res.zone.id}-${i}`}
                    onClick={() => handleSelect(res)}
                    onMouseEnter={() => setActiveIdx(i)}
                    className={`w-full text-left px-4 py-3 flex items-start gap-3 transition-all duration-150 border-b border-white/5 last:border-0 cursor-pointer ${
                      isActive ? 'bg-cyan-500/10' : 'hover:bg-white/5'
                    }`}
                  >
                    {/* Zone badge */}
                    <div className="shrink-0 pt-0.5">
                      <span className={`text-[9px] font-orbitron font-bold px-2 py-0.5 rounded border ${catClass}`}>
                        {res.zone.code}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="flex-1 min-w-0">
                      {res.matchType === 'feature' ? (
                        <>
                          <p className="text-[11px] text-white font-sans leading-snug truncate">
                            {res.matchedFeature}
                          </p>
                          <p className="text-[9px] text-gray-500 font-sans mt-0.5 truncate">
                            {res.zone.name}
                          </p>
                        </>
                      ) : (
                        <>
                          <p className="text-[11px] text-white font-orbitron font-bold leading-snug truncate">
                            {res.zone.name}
                          </p>
                          <p className="text-[9px] text-gray-500 font-sans mt-0.5 line-clamp-1">
                            {res.zone.pitch.slice(0, 80)}...
                          </p>
                        </>
                      )}
                    </div>

                    {/* Arrow */}
                    <ChevronRight className={`w-3.5 h-3.5 shrink-0 mt-0.5 transition-colors ${isActive ? 'text-cyan-400' : 'text-gray-600'}`} />
                  </button>
                );
              })}

              {/* Footer CTA */}
              <div className="px-4 py-2 bg-black/40 border-t border-white/5">
                <p className="text-[9px] text-gray-600 font-sans">
                  Press <kbd className="text-gray-400 bg-white/10 px-1 py-0.5 rounded text-[8px]">↵</kbd> to open zone details
                </p>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
