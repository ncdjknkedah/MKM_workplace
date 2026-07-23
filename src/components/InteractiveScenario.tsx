import { useState } from 'react';
import { UserCheck, MessageSquare, AlertCircle, CheckCircle2, HelpCircle } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface Scenario {
  id: number;
  title: string;
  situation: string;
  options: {
    label: string;
    isEmpathetic: boolean;
    feedback: string;
  }[];
}

const scenarios: Scenario[] = [
  {
    id: 1,
    title: "Situasi 1: Rakan Sekerja Kelihatan Murung di Klinik / Wad",
    situation: "Seorang pembantu perawatan kesihatan di klinik anda sering kelihatan murung, menangis secara bersendirian di bilik rehat, dan mutu kerjanya merosot secara mendadak baru-baru ini.",
    options: [
      {
        label: "Sebarkan berita dalam kalangan staf lain supaya orang ramai berhati-hati dengannya.",
        isEmpathetic: false,
        feedback: "Tindakan ini meningkatkan STIGMA dan menyebabkan rakan berasa lebih terasing serta takut memohon bantuan."
      },
      {
        label: "Duduk bersama secara peribadi, dengar tanpa menghukum, dan tawarkan panduan Talian HEAL 15555 / Kaunselor.",
        isEmpathetic: true,
        feedback: "Syabas! Ini amalan berempati tinggi mengikut prinsip Let's TALK. Menjadi pendengar tanpa stigma menyelamatkan nyawa."
      },
      {
        label: "Abaikan sahaja kerana itu hal peribadi beliau dan tiada kaitan dengan tugas saya.",
        isEmpathetic: false,
        feedback: "Ketidakprihatinan menyebabkan rakan terperangkap dalam distress berpanjangan tanpa sokongan persekitaran kerja."
      }
    ]
  },
  {
    id: 2,
    title: "Situasi 2: Kakitangan Kembali Bekerja Selepas Rawatan Psikiatri",
    situation: "Seorang jururawat wad kembali bertugas selepas mengambil cuti rawatan psikiatri selama sebulan akibat gangguan keresahan major (Anxiety Disorder).",
    options: [
      {
        label: "Sambut kepulangan beliau dengan mesra, atur beban tugas secara berperingkat (Return-to-Work), dan elakkan soalan sensitif.",
        isEmpathetic: true,
        feedback: "Tepat sekali! Program Return-To-Work (RTW) yang disokong rakan dan majikan amat penting untuk pemulihan jangka panjang."
      },
      {
        label: "Beri amaran keras bahawa beliau tidak boleh cuti lagi dan mesti selesaikan semua tugasan berat tertunggak serta-merta.",
        isEmpathetic: false,
        feedback: "Tekanan keterlaluan sebaik sahaja kembali bertugas boleh memicu relaps (serangan semula) dan kecederaan emosi."
      }
    ]
  }
];

interface InteractiveScenarioProps {
  isMuted: boolean;
}

export default function InteractiveScenario({ isMuted }: InteractiveScenarioProps) {
  const [selectedOptions, setSelectedOptions] = useState<Record<number, number>>({});

  const handleSelectOption = (scenarioId: number, optionIdx: number) => {
    soundEffects.select(isMuted);
    setSelectedOptions((prev) => ({
      ...prev,
      [scenarioId]: optionIdx
    }));
  };

  return (
    <div className="space-y-6">
      <div className="bg-slate-900 text-white p-6 rounded-2xl shadow-lg border-l-8 border-teal-500 flex items-start gap-4">
        <UserCheck className="w-8 h-8 text-teal-400 flex-shrink-0 mt-1" />
        <div>
          <h3 className="text-xl font-bold font-serif mb-1">Simulasi Dilema & Bantuan Empati Tempat Kerja</h3>
          <p className="text-xs text-slate-300">
            Pilih respons paling wajar bagi setiap situasi klinikal di bawah untuk menguji kepekaan empati dan anti-stigma anda.
          </p>
        </div>
      </div>

      <div className="space-y-6">
        {scenarios.map((sc) => {
          const currentSelection = selectedOptions[sc.id];

          return (
            <div key={sc.id} className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm space-y-4">
              <div className="flex items-center gap-2 text-teal-800 font-bold text-lg font-serif border-b border-slate-100 pb-2">
                <MessageSquare className="w-5 h-5 text-teal-600" />
                <span>{sc.title}</span>
              </div>

              <div className="bg-slate-50 p-4 rounded-xl border border-slate-200/80 text-slate-700 text-sm leading-relaxed">
                <strong className="text-slate-900 font-semibold block mb-1">Pemerhatian Senario:</strong>
                <p>{sc.situation}</p>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 block">
                  Pilih Tindakan Anda:
                </label>
                {sc.options.map((opt, idx) => {
                  const isSelected = currentSelection === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleSelectOption(sc.id, idx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all text-sm flex items-start gap-3 ${
                        isSelected
                          ? opt.isEmpathetic
                            ? 'bg-emerald-50 border-emerald-500 ring-2 ring-emerald-500/30 text-emerald-900 font-medium'
                            : 'bg-rose-50 border-rose-400 ring-2 ring-rose-400/30 text-rose-900 font-medium'
                          : 'bg-white border-slate-200 hover:bg-slate-50 text-slate-700'
                      }`}
                    >
                      <span className="mt-0.5 flex-shrink-0">
                        {isSelected ? (
                          opt.isEmpathetic ? (
                            <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-rose-600" />
                          )
                        ) : (
                          <HelpCircle className="w-5 h-5 text-slate-400" />
                        )}
                      </span>
                      <div className="flex-1">
                        <p>{opt.label}</p>
                        {isSelected && (
                          <div
                            className={`mt-3 p-3 rounded-lg text-xs leading-relaxed border ${
                              opt.isEmpathetic
                                ? 'bg-emerald-100/70 border-emerald-300 text-emerald-950'
                                : 'bg-rose-100/70 border-rose-300 text-rose-950'
                            }`}
                          >
                            <strong className="block mb-0.5">Ulasan Modul:</strong>
                            {opt.feedback}
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
