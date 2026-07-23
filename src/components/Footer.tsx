import { ArrowLeft, ArrowRight, Bookmark } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface FooterProps {
  currentSlide: number;
  totalSlides: number;
  chapterTitle: string;
  nextSlide: () => void;
  prevSlide: () => void;
  isMuted: boolean;
  isResultSlide: boolean;
}

export default function Footer({
  currentSlide,
  totalSlides,
  chapterTitle,
  nextSlide,
  prevSlide,
  isMuted,
  isResultSlide
}: FooterProps) {
  if (isResultSlide) {
    return null; // Don't show standard prev/next footer on final result screen
  }

  const handlePrev = () => {
    soundEffects.click(isMuted);
    prevSlide();
  };

  const handleNext = () => {
    soundEffects.click(isMuted);
    nextSlide();
  };

  return (
    <footer className="bg-white/95 backdrop-blur-md border-t border-slate-200 p-3.5 sm:p-4 fixed bottom-0 left-0 right-0 z-30 flex items-center justify-between shadow-[0_-4px_20px_rgba(0,0,0,0.06)] no-print">
      {/* Prev Button */}
      <button
        onClick={handlePrev}
        disabled={currentSlide === 0}
        className="px-4 sm:px-6 py-2.5 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-xs sm:text-sm disabled:opacity-30 disabled:pointer-events-none transition flex items-center gap-2 shadow-sm"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Kembali</span>
      </button>

      {/* Center Indicator */}
      <div className="flex flex-col items-center justify-center text-center">
        <div className="hidden min-[480px]:flex items-center gap-1.5 text-[11px] font-bold text-teal-800 uppercase tracking-widest mb-0.5">
          <Bookmark className="w-3 h-3 text-teal-600" />
          <span>{chapterTitle}</span>
        </div>
        <div className="text-xs font-mono font-bold text-slate-500 bg-slate-100 px-3 py-1 rounded-full border border-slate-200/80">
          {currentSlide + 1} / {totalSlides}
        </div>
      </div>

      {/* Next Button */}
      <button
        onClick={handleNext}
        className="px-5 sm:px-7 py-2.5 rounded-xl bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs sm:text-sm transition shadow-md shadow-teal-700/20 flex items-center gap-2 transform hover:-translate-y-0.5 active:translate-y-0"
      >
        <span>Seterusnya</span>
        <ArrowRight className="w-4 h-4" />
      </button>
    </footer>
  );
}
