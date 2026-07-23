import { useState } from 'react';
import { Slide } from '../types';
import { Search, CheckCircle2, ChevronRight, Brain, X } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface SidebarProps {
  slides: Slide[];
  currentSlide: number;
  visitedSlides: Set<number>;
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean) => void;
  jumpToSlide: (index: number) => void;
  isMuted: boolean;
}

export default function Sidebar({
  slides,
  currentSlide,
  visitedSlides,
  isSidebarOpen,
  setIsSidebarOpen,
  jumpToSlide,
  isMuted
}: SidebarProps) {
  const [searchTerm, setSearchTerm] = useState('');

  const handleSelectSlide = (idx: number) => {
    soundEffects.click(isMuted);
    jumpToSlide(idx);
    // On mobile screens, close sidebar automatically after selecting
    if (window.innerWidth < 768) {
      setIsSidebarOpen(false);
    }
  };

  const filteredSlides = slides.map((s, originalIdx) => ({
    ...s,
    originalIdx
  })).filter((s) => {
    if (s.type === 'header') return false; // Filter out section header dividers from nav list
    if (!searchTerm.trim()) return true;
    const term = searchTerm.toLowerCase();
    return s.title.toLowerCase().includes(term) || s.chapter.toLowerCase().includes(term);
  });

  return (
    <>
      {/* Mobile & Desktop Overlay Backdrop when sidebar is open */}
      {isSidebarOpen && (
        <div
          onClick={() => setIsSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/50 backdrop-blur-xs z-40 transition-opacity no-print"
        />
      )}

      {/* Sidebar Drawer */}
      <aside
        className={`fixed top-0 left-0 z-50 w-80 md:w-88 h-full bg-slate-900 text-slate-200 flex flex-col transition-transform duration-300 ease-out shadow-2xl border-r border-slate-800 no-print ${
          isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        {/* Sidebar Header */}
        <div className="p-5 bg-teal-950 border-b border-teal-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-teal-700 text-teal-100 flex items-center justify-center shadow-md">
              <Brain className="w-6 h-6" />
            </div>
            <div>
              <h2 className="text-base font-bold font-serif uppercase tracking-wider text-teal-200">
                Minda Sihat
              </h2>
              <p className="text-[10px] font-semibold text-teal-300 uppercase tracking-widest">
                UNIT NCD | JKN KEDAH
              </p>
            </div>
          </div>

          <button
            onClick={() => setIsSidebarOpen(false)}
            className="p-2 text-slate-400 hover:text-white rounded-lg hover:bg-teal-900 transition"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Search Bar */}
        <div className="p-4 bg-slate-950 border-b border-slate-850">
          <div className="relative">
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Cari topik atau bab..."
              className="w-full pl-9 pr-4 py-2.5 bg-slate-900 border border-slate-700 rounded-xl text-xs text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-teal-500 transition"
            />
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
          </div>
        </div>

        {/* Slide List Navigation */}
        <nav className="flex-1 overflow-y-auto py-2 space-y-1 px-3 text-xs custom-scrollbar">
          {filteredSlides.map((s) => {
            const idx = s.originalIdx;
            const isActive = idx === currentSlide;
            const isVisited = visitedSlides.has(idx);

            return (
              <button
                key={idx}
                onClick={() => handleSelectSlide(idx)}
                className={`w-full text-left px-3.5 py-3 rounded-xl transition-all duration-200 flex items-center justify-between group ${
                  isActive
                    ? 'bg-teal-700 text-white font-bold shadow-md ring-1 ring-teal-500'
                    : 'text-slate-300 hover:bg-slate-800 hover:text-white'
                }`}
              >
                <div className="flex items-center gap-3 min-w-0 pr-2">
                  <span
                    className={`text-[11px] font-mono px-2 py-0.5 rounded-md flex-shrink-0 font-semibold ${
                      isActive ? 'bg-teal-900 text-teal-200' : 'bg-slate-800 text-slate-400'
                    }`}
                  >
                    {idx + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-xs group-hover:text-white leading-tight">
                      {s.title}
                    </p>
                    <p className="text-[10px] text-slate-400 opacity-80 uppercase tracking-wider font-mono">
                      {s.chapter}
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-1 flex-shrink-0">
                  {isVisited && !isActive && (
                    <CheckCircle2 className="w-3.5 h-3.5 text-emerald-400 opacity-80" />
                  )}
                  <ChevronRight className="w-3.5 h-3.5 opacity-40 group-hover:opacity-100 transition" />
                </div>
              </button>
            );
          })}
        </nav>

        {/* Sidebar Footer */}
        <div className="p-4 bg-slate-950 border-t border-slate-900 text-[11px] text-center text-slate-500">
          <p className="font-semibold text-slate-400">&copy; 2026 Jabatan Kesihatan Negeri Kedah</p>
          <p className="text-[10px] text-slate-600 mt-0.5">Adaptasi NCEMH KKM Malaysia</p>
        </div>
      </aside>
    </>
  );
}
