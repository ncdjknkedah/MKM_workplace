import { useState } from 'react';
import { Sun, Zap, CheckCircle2, AlertTriangle, ArrowRightLeft } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface EustressDistressViewProps {
  isMuted: boolean;
}

export default function EustressDistressView({ isMuted }: EustressDistressViewProps) {
  const [activeTab, setActiveTab] = useState<'eustress' | 'distress'>('eustress');

  return (
    <div className="space-y-6">
      {/* Tab Switcher */}
      <div className="bg-slate-200/80 p-1.5 rounded-2xl flex max-w-md mx-auto shadow-inner">
        <button
          onClick={() => {
            soundEffects.click(isMuted);
            setActiveTab('eustress');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
            activeTab === 'eustress'
              ? 'bg-emerald-600 text-white shadow-md'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Sun className="w-4 h-4" />
          <span>Eustress (Positif)</span>
        </button>

        <button
          onClick={() => {
            soundEffects.click(isMuted);
            setActiveTab('distress');
          }}
          className={`flex-1 py-3 px-4 rounded-xl font-bold text-sm transition flex items-center justify-center gap-2 ${
            activeTab === 'distress'
              ? 'bg-rose-600 text-white shadow-md'
              : 'text-slate-700 hover:text-slate-900'
          }`}
        >
          <Zap className="w-4 h-4" />
          <span>Distress (Negatif)</span>
        </button>
      </div>

      {/* Side-by-side or Tab Display */}
      {activeTab === 'eustress' ? (
        <div className="bg-white p-8 rounded-3xl border-t-[8px] border-emerald-500 shadow-xl space-y-6 animate-fadeIn">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-emerald-100 text-emerald-700 rounded-2xl">
              <Sun className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-700 bg-emerald-50 px-2.5 py-0.5 rounded-full border border-emerald-200">
                Stres Sederhana Mendorong
              </span>
              <h3 className="text-2xl font-bold text-slate-900 font-serif">Eustress (Stres Positif)</h3>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed bg-emerald-50/50 p-4 rounded-2xl border border-emerald-100">
            Eustress merujuk kepada tahap tekanan fizikal dan emosi tahap sederhana yang bertindak sebagai pemangkin motivasi. Ia merangsang rembesan hormon adrenalina yang membantu kita kekal fokus, tajam, dan bersemangat untuk menyelesaikan sasaran kerja.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <strong className="text-xs uppercase tracking-wider text-emerald-800 font-bold block mb-2">
                Manfaat & Ciri-Ciri:
              </strong>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Memberikan dorongan motivasi luar biasa.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Meningkatkan daya tumpuan & produktiviti.</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
                  <span>Merangsang penyelesaian masalah secara kreatif.</span>
                </li>
              </ul>
            </div>

            <div className="bg-emerald-900 text-emerald-100 p-4 rounded-2xl">
              <strong className="text-xs uppercase tracking-wider text-amber-300 font-bold block mb-2">
                Contoh Tempat Kerja:
              </strong>
              <p className="text-xs leading-relaxed">
                Persediaan menjelang audit kualiti hospital atau cabaran menyelesaikan projek pendaftaran pesakit baharu yang memberikan kepuasan kerja apabila berjaya disempurnakan.
              </p>
            </div>
          </div>
        </div>
      ) : (
        <div className="bg-white p-8 rounded-3xl border-t-[8px] border-rose-500 shadow-xl space-y-6 animate-fadeIn">
          <div className="flex items-center gap-4">
            <div className="p-4 bg-rose-100 text-rose-700 rounded-2xl">
              <Zap className="w-8 h-8" />
            </div>
            <div>
              <span className="text-xs font-bold uppercase tracking-widest text-rose-700 bg-rose-50 px-2.5 py-0.5 rounded-full border border-rose-200">
                Stres Kronik Memudaratkan
              </span>
              <h3 className="text-2xl font-bold text-slate-900 font-serif">Distress (Stres Negatif)</h3>
            </div>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed bg-rose-50/50 p-4 rounded-2xl border border-rose-100">
            Distress berlaku apabila tuntutan dan tekanan kerja berpanjangan mengatasi kemampuan atau kemahiran daya tindak (coping) individu. Ia merosakkan sistem imun fizikal dan mencetuskan kemurungan serta burnout.
          </p>

          <div className="grid sm:grid-cols-2 gap-4">
            <div className="bg-slate-50 p-4 rounded-2xl border border-slate-200">
              <strong className="text-xs uppercase tracking-wider text-rose-800 font-bold block mb-2">
                Bahaya & Kesan Klinik:
              </strong>
              <ul className="text-xs text-slate-700 space-y-2">
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                  <span>Punca kemurungan (Depression) & keresahan (Anxiety).</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                  <span>Mendorong kelesuan jiwa (Burnout) & kelesuan emosi.</span>
                </li>
                <li className="flex items-start gap-2">
                  <AlertTriangle className="w-4 h-4 text-rose-600 flex-shrink-0 mt-0.5" />
                  <span>Menjejaskan fungsi fizikal (migrain, insomnia, hipertensi).</span>
                </li>
              </ul>
            </div>

            <div className="bg-rose-950 text-rose-100 p-4 rounded-2xl">
              <strong className="text-xs uppercase tracking-wider text-rose-300 font-bold block mb-2">
                Contoh Tempat Kerja:
              </strong>
              <p className="text-xs leading-relaxed">
                Bebanan tugas melampau tanpa rehat mencukupi, konflik toksik berpanjangan dengan rakan sekerja, atau gangguan dibuli/sindir di pejabat.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
