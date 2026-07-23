import { 
  Menu, X, Volume2, VolumeX, ZoomIn, ZoomOut, Brain, Sparkles, Bookmark 
} from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface HeaderProps {
  isSidebarOpen: boolean;
  setIsSidebarOpen: (val: boolean | ((prev: boolean) => boolean)) => void;
  textSizeMultiplier: number;
  setTextSizeMultiplier: (val: number | ((prev: number) => number)) => void;
  isMuted: boolean;
  setIsMuted: (val: boolean | ((prev: boolean) => boolean)) => void;
  currentSlide: number;
  totalSlides: number;
  chapterTitle: string;
}

export default function Header({
  isSidebarOpen,
  setIsSidebarOpen,
  textSizeMultiplier,
  setTextSizeMultiplier,
  isMuted,
  setIsMuted,
  currentSlide,
  totalSlides,
  chapterTitle
}: HeaderProps) {
  const progressPct = Math.round(((currentSlide + 1) / totalSlides) * 100);

  const toggleSidebar = () => {
    soundEffects.click(isMuted);
    setIsSidebarOpen((prev) => !prev);
  };

  const increaseTextSize = () => {
    soundEffects.click(isMuted);
    setTextSizeMultiplier((prev) => Math.min(130, prev + 10));
  };

  const decreaseTextSize = () => {
    soundEffects.click(isMuted);
    setTextSizeMultiplier((prev) => Math.max(90, prev - 10));
  };

  const toggleMute = () => {
    setIsMuted((prev) => !prev);
  };

  return (
    <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 shadow-sm no-print">
      {/* Top Thin Progress Bar */}
      <div className="h-1.5 w-full bg-slate-100 overflow-hidden">
        <div
          className="h-full bg-gradient-to-r from-teal-600 via-teal-500 to-emerald-400 transition-all duration-300 ease-out"
          style={{ width: `${progressPct}%` }}
        />
      </div>

      <div className="px-4 md:px-6 py-3 flex items-center justify-between gap-3">
        {/* Left Section: Sidebar Toggle & Branding */}
        <div className="flex items-center gap-3">
          <button
            onClick={toggleSidebar}
            className="p-2.5 rounded-xl bg-teal-900 text-teal-100 hover:bg-teal-800 hover:text-white transition shadow-sm flex items-center gap-2 text-xs font-bold"
            title="Buka / Tutup Menu Modul"
          >
            {isSidebarOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            <span className="hidden sm:inline">Menu Modul</span>
          </button>

          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-teal-700 to-teal-900 text-teal-200 flex items-center justify-center shadow-md">
              <Brain className="w-5 h-5" />
            </div>
            <div className="hidden min-[420px]:block">
              <h1 className="text-sm font-bold text-slate-900 font-serif leading-tight">
                Minda Sihat JKN Kedah
              </h1>
              <p className="text-[10px] text-teal-700 font-semibold uppercase tracking-wider">
                Unit NCD | Jabatan Kesihatan Kedah
              </p>
            </div>
          </div>
        </div>

        {/* Center Section: Chapter Pill */}
        <div className="hidden md:flex items-center gap-2 bg-teal-50 border border-teal-200/80 px-3.5 py-1.5 rounded-full text-xs font-bold text-teal-900">
          <Bookmark className="w-3.5 h-3.5 text-teal-600" />
          <span className="uppercase tracking-wider">{chapterTitle}</span>
          <span className="text-teal-400">|</span>
          <span className="font-mono text-slate-600">{progressPct}%</span>
        </div>

        {/* Right Section: Text Size & Mute Controls */}
        <div className="flex items-center gap-1.5 sm:gap-2">
          {/* Text Size Adjuster */}
          <div className="flex items-center bg-slate-100 p-1 rounded-xl border border-slate-200 text-xs font-bold text-slate-700">
            <button
              onClick={decreaseTextSize}
              disabled={textSizeMultiplier <= 90}
              className="px-2 py-1 hover:bg-white rounded-lg disabled:opacity-40 transition"
              title="Kecilkan Saiz Tulisan"
            >
              A-
            </button>
            <span className="px-1.5 text-[11px] font-mono text-slate-500 hidden sm:inline">
              {textSizeMultiplier}%
            </span>
            <button
              onClick={increaseTextSize}
              disabled={textSizeMultiplier >= 130}
              className="px-2 py-1 hover:bg-white rounded-lg disabled:opacity-40 transition"
              title="Besarkan Saiz Tulisan"
            >
              A+
            </button>
          </div>

          {/* Sound Toggle */}
          <button
            onClick={toggleMute}
            className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 border border-slate-200 transition"
            title={isMuted ? 'Nyahbisu Bunyi UI' : 'Bisu Bunyi UI'}
          >
            {isMuted ? <VolumeX className="w-4 h-4 text-slate-400" /> : <Volume2 className="w-4 h-4 text-teal-700" />}
          </button>
        </div>
      </div>
    </header>
  );
}
