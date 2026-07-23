import { useState } from 'react';
import { HelpCircle, CheckCircle2, XCircle, RotateCw } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface MitosFaktaViewProps {
  isMuted: boolean;
}

interface MythItem {
  id: number;
  mitos: string;
  fakta: string;
  penjelasan: string;
}

const mythItems: MythItem[] = [
  {
    id: 1,
    mitos: "Penyakit mental adalah muktamad dan tidak boleh dirawat.",
    fakta: "Boleh Dirawat & Dikawal",
    penjelasan: "Penyakit mental sama seperti penyakit fizikal (kencing manis/darah tinggi). Pesakit Boleh Sembuh dan Bekerja Secara Produktif dengan bantuan pengubatan, terapi psikologi, serta sokongan rakan sekerja."
  },
  {
    id: 2,
    mitos: "Pesakit mental sentiasa berpewatakan agresif, ganas dan berbahaya.",
    fakta: "10x Lebih Berisiko Jadi Mangsa Keganasan",
    penjelasan: "Fakta membuktikan pesakit mental lebih cenderung mencederakan diri sendiri berbanding orang lain. Mereka kerap menjadi mangsa buli, diskriminasi, dan penipuan masyarakat."
  },
  {
    id: 3,
    mitos: "Individu dengan penyakit mental tidak mampu bekerja atau menyumbang.",
    fakta: "Mampu Bekerja Cemerlang Melalui Program Return-To-Work",
    penjelasan: "Sebilangan besar individu dengan diagnosis mental mampu melaksanakan tugas dengan baik apabila mendapat persekitaran kerja inklusif dan penyesuaian beban kerja bersesuaian."
  },
  {
    id: 4,
    mitos: "Kelemahan iman atau kurang disiplin adalah punca utama penyakit mental.",
    fakta: "Ketidakseimbangan Kimia Otak & Faktor Psikososial",
    penjelasan: "Penyakit mental adalah gangguan biopsikososial yang melibatkan fungsi pemindah saraf (neurotransmiter) di otak, sejarah trauma, genetik, serta tekanan persekitaran yang melampau."
  }
];

export default function MitosFaktaView({ isMuted }: MitosFaktaViewProps) {
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});

  const toggleFlip = (id: number) => {
    soundEffects.click(isMuted);
    setFlippedCards((prev) => ({
      ...prev,
      [id]: !prev[id]
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-teal-900 text-white p-6 rounded-2xl shadow-lg border-l-8 border-teal-400 flex items-start gap-4">
        <HelpCircle className="w-8 h-8 text-teal-300 flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-xl font-bold font-serif mb-1">Tekan Kad Untuk Membuka Fakta Sebenar</h3>
          <p className="text-sm text-teal-100 leading-relaxed">
            Stigma dan salah faham menghentikan kakitangan daripada mendapatkan bantuan awal. Mari kita semak dan ubah persepsi ini melalui fakta perubatan rasmi KKM.
          </p>
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-6">
        {mythItems.map((item) => {
          const isFlipped = flippedCards[item.id];
          return (
            <div
              key={item.id}
              onClick={() => toggleFlip(item.id)}
              className={`cursor-pointer min-h-[220px] rounded-2xl p-6 transition-all duration-500 shadow-md border flex flex-col justify-between relative overflow-hidden group hover:shadow-xl ${
                isFlipped
                  ? 'bg-emerald-950 text-white border-emerald-500'
                  : 'bg-white text-slate-800 border-slate-200 hover:border-teal-400'
              }`}
            >
              {/* Card Header Tag */}
              <div className="flex items-center justify-between mb-4">
                <span
                  className={`text-xs font-bold uppercase tracking-widest px-3 py-1 rounded-full flex items-center gap-1.5 ${
                    isFlipped
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'
                      : 'bg-rose-100 text-rose-700'
                  }`}
                >
                  {isFlipped ? (
                    <>
                      <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Fakta Sebenar
                    </>
                  ) : (
                    <>
                      <XCircle className="w-4 h-4 text-rose-500" /> Mitos {item.id}
                    </>
                  )}
                </span>
                <span className="text-xs text-slate-400 group-hover:text-teal-600 flex items-center gap-1 font-semibold">
                  <RotateCw className="w-3.5 h-3.5" /> Tekan Kad
                </span>
              </div>

              {/* Card Body */}
              <div className="my-auto">
                {!isFlipped ? (
                  <div>
                    <h4 className="text-xl font-bold font-serif text-slate-900 leading-snug mb-2">
                      "{item.mitos}"
                    </h4>
                    <p className="text-xs text-slate-500 italic">
                      Klik kad ini untuk mengetahui mengapa pandangan ini salah.
                    </p>
                  </div>
                ) : (
                  <div className="animate-fadeIn">
                    <h4 className="text-lg font-bold text-emerald-300 mb-2 border-b border-emerald-800 pb-2">
                      {item.fakta}
                    </h4>
                    <p className="text-sm text-emerald-100 leading-relaxed font-sans">
                      {item.penjelasan}
                    </p>
                  </div>
                )}
              </div>

              {/* Bottom indicator */}
              <div className="mt-4 pt-3 border-t border-slate-100 dark:border-emerald-900/50 text-right">
                <span className="text-xs font-bold text-teal-600 dark:text-emerald-400">
                  {isFlipped ? '← Tekan semula untuk Mitos' : 'Tekan untuk jawapan fakta →'}
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
