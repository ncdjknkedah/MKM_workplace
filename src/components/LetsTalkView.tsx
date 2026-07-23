import { useState } from 'react';
import { PhoneCall, HeartHandshake, ShieldCheck, MessageCircle } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface LetsTalkViewProps {
  isMuted: boolean;
}

export default function LetsTalkView({ isMuted }: LetsTalkViewProps) {
  const [activeTab, setActiveTab] = useState<'T' | 'A' | 'L' | 'K'>('T');

  const talkDetails = {
    T: {
      letter: "T",
      title: "Tell someone you trust",
      maksud: "Luahkan kepada insan yang anda percayai",
      huraian: "Jangan memendam perasaan duka, cemas, atau tertekan secara bersendirian. Kongsikan masalah anda kepada ahli keluarga, rakan sekerja berempati, atau pegawai psikologi/kaunselor fasiliti bertugas.",
      contoh: "Contoh: 'Saya rasa sangat tertekan dengan tugasan minggu ini, boleh kita berbual sebentar?'"
    },
    A: {
      letter: "A",
      title: "Ask for help",
      maksud: "Minta bantuan tanpa rasa ragu atau malu",
      huraian: "Mempunyai kesedaran untuk memohon bantuan profesional bukannya tanda kelemahan, sebaliknya bukti keberanian dalam menjaga kesejahteraan diri dan keselamatan pesakit.",
      contoh: "Contoh: Menghubungi Talian HEAL 15555 atau membuat temu janji dengan Unit Psikologi Kaunseling."
    },
    L: {
      letter: "L",
      title: "Listen without judgement",
      maksud: "Dengar dengan empati penuh tanpa menghukum",
      huraian: "Sebagai rakan sekerja atau ketua, berikan perhatian sepenuhnya apabila rakan meluahkan perasaan. Elakkan sindiran, gosip, atau membanding-bandingkan kesusahan.",
      contoh: "Contoh: 'Saya di sini untuk mendengar, anda tidak keseorangan dalam menghadapinya.'"
    },    K: {
      letter: "K",
      title: "Know where to seek help",
      maksud: "Ketahui salur pautan & direktori talian krisis",
      huraian: "Sentiasa menyimpan talian krisis psikiatri kebangsaan dan alamat Klinik Kesihatan / Hospital berhampiran yang menyediakan perkhidmatan Kesihatan Mental.",
      contoh: "Contoh: Talian HEAL 15555 (NCEMH) & Talian Kasih 15999."
    }
  };

  const current = talkDetails[activeTab];

  return (
    <div className="space-y-6">
      {/* TALK Interactive Builder */}
      <div className="bg-gradient-to-br from-teal-900 via-teal-800 to-emerald-900 text-white p-6 md:p-8 rounded-3xl shadow-xl">
        <div className="text-center max-w-xl mx-auto mb-6">
          <div className="inline-flex items-center gap-2 bg-amber-400/20 text-amber-300 border border-amber-400/30 px-3 py-1 rounded-full text-xs font-bold uppercase tracking-widest mb-2">
            <MessageCircle className="w-4 h-4" /> Kempen Kebangsaan KKM
          </div>
          <h3 className="text-3xl font-black font-serif tracking-wider text-amber-300">LET'S TALK</h3>
          <p className="text-xs text-teal-100 mt-1">Tekan setiap huruf di bawah untuk meneroka konsep intervensi minda sihat</p>
        </div>

        {/* Letter Tabs */}
        <div className="grid grid-cols-4 gap-3 max-w-md mx-auto mb-6">
          {(['T', 'A', 'L', 'K'] as const).map((letKey) => (
            <button
              key={letKey}
              onClick={() => {
                soundEffects.click(isMuted);
                setActiveTab(letKey);
              }}
              className={`py-4 rounded-2xl font-black text-2xl transition transform active:scale-95 shadow-md ${
                activeTab === letKey
                  ? 'bg-amber-400 text-slate-950 scale-105 ring-4 ring-amber-300/40'
                  : 'bg-teal-950/60 text-teal-100 hover:bg-teal-700/60'
              }`}
            >
              {letKey}
            </button>
          ))}
        </div>

        {/* Tab Detail Display */}
        <div className="bg-white/10 backdrop-blur-md border border-white/20 p-6 rounded-2xl text-left max-w-xl mx-auto animate-fadeIn">
          <div className="flex items-center gap-3 mb-2">
            <span className="w-10 h-10 rounded-full bg-amber-400 text-slate-950 font-black text-xl flex items-center justify-center">
              {current.letter}
            </span>
            <div>
              <h4 className="text-xl font-bold text-amber-300 font-serif leading-tight">{current.title}</h4>
              <p className="text-xs text-teal-100 font-medium">{current.maksud}</p>
            </div>
          </div>
          <p className="text-sm text-slate-100 leading-relaxed my-3">{current.huraian}</p>
          <div className="bg-slate-950/40 p-3 rounded-xl border border-white/10 text-xs text-amber-200 italic">
            {current.contoh}
          </div>
        </div>
      </div>

      {/* HEAL 15555 Hotline & Emergency Cards */}
      <div className="grid md:grid-cols-12 gap-6">
        <div className="md:col-span-6 bg-gradient-to-br from-rose-600 to-rose-800 text-white p-6 md:p-8 rounded-3xl shadow-xl flex flex-col justify-between relative overflow-hidden">
          <div className="absolute -right-8 -bottom-8 opacity-10 text-9xl">
            <PhoneCall />
          </div>

          <div>
            <div className="inline-flex items-center gap-1.5 bg-white/20 text-white px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider mb-3">
              <ShieldCheck className="w-4 h-4" /> Pusat NCEMH KKM
            </div>
            <h3 className="text-2xl font-bold font-serif mb-1">Talian HEAL 15555</h3>
            <p className="text-xs text-rose-100 mb-6">"Help with Empathy and Love" - Dikendalikan oleh Pegawai Psikologi KKM</p>

            <a
              href="tel:15555"
              className="inline-flex items-center justify-center gap-3 bg-white text-rose-700 px-6 py-4 rounded-2xl font-black text-2xl shadow-xl hover:bg-rose-50 transition transform hover:-translate-y-1 active:translate-y-0 w-full"
            >
              <PhoneCall className="w-7 h-7 text-rose-600 animate-bounce" />
              <span>15555</span>
            </a>
          </div>

          <p className="text-[11px] text-rose-100 text-center mt-4 bg-rose-950/30 p-2 rounded-xl">
            Waktu Operasi: 8:00 Pagi - 12:00 Tengah Malam (Setiap Hari Termasuk Cuti Umum)
          </p>
        </div>

        <div className="md:col-span-6 bg-white p-6 rounded-3xl border border-slate-200 shadow-md flex flex-col justify-between">
          <div>
            <h4 className="font-bold text-slate-900 text-lg border-b border-slate-100 pb-3 mb-4 flex items-center gap-2 font-serif">
              <HeartHandshake className="w-5 h-5 text-teal-600" />
              Direktori Talian Bantuan Sokongan
            </h4>

            <div className="grid grid-cols-2 gap-3">
              <a
                href="tel:15999"
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl transition group text-left"
              >
                <strong className="text-xs text-slate-800 block group-hover:text-teal-900">Talian KASIH</strong>
                <span className="text-sm font-black font-mono text-teal-700">15999</span>
              </a>

              <a
                href="tel:0376272929"
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl transition group text-left"
              >
                <strong className="text-xs text-slate-800 block group-hover:text-teal-900">Befrienders KL</strong>
                <span className="text-sm font-black font-mono text-teal-700">03-7627 2929</span>
              </a>

              <a
                href="tel:1800820066"
                className="p-3 bg-slate-50 hover:bg-teal-50 border border-slate-200 hover:border-teal-300 rounded-xl transition group text-left"
              >
                <strong className="text-xs text-slate-800 block group-hover:text-teal-900">MIASA Malaysia</strong>
                <span className="text-sm font-black font-mono text-teal-700">1-800-820066</span>
              </a>

              <a
                href="tel:999"
                className="p-3 bg-rose-50 hover:bg-rose-100 border border-rose-200 rounded-xl transition group text-left"
              >
                <strong className="text-xs text-rose-900 block">Kecemasan Nyawa</strong>
                <span className="text-sm font-black font-mono text-rose-700">999</span>
              </a>
            </div>
          </div>

          <p className="text-xs text-slate-500 italic mt-4 pt-3 border-t border-slate-100">
            Perkhidmatan kaunseling talian adalah sulit dan mematuhi etika rahsia perubatan.
          </p>
        </div>
      </div>
    </div>
  );
}
