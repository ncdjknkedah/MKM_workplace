import { useState } from 'react';
import { 
  Users, Clock, Brain, Heart, MessageSquare, 
  Smile, ShieldAlert, Sparkles, CheckCircle, ChevronRight, X
} from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface TenTipsViewProps {
  isMuted: boolean;
}

interface TipDetail {
  id: number;
  title: string;
  icon: typeof Users;
  color: string;
  short: string;
  detail: string;
  amalanKesihatan: string;
}

const tipsList: TipDetail[] = [
  {
    id: 1,
    title: "Tingkatkan Sokongan Sosial",
    icon: Users,
    color: "bg-teal-50 text-teal-700 border-teal-200 hover:border-teal-500",
    short: "Bina rangkaian persahabatan positif dengan rakan sekerja.",
    detail: "Luahkan bebanan tugasan secara rasional kepada rakan sejawatan yang dipercayai. Amalkan tradisi saling bertanya khabar di fasiliti bertugas.",
    amalanKesihatan: "Contoh: Sesi 'Bicara Santai Minda Sihat' bersama rakan sekerja sewaktu rehat tengah hari."
  },
  {
    id: 2,
    title: "Pengurusan Masa Berkesan",
    icon: Clock,
    color: "bg-blue-50 text-blue-700 border-blue-200 hover:border-blue-500",
    short: "Susun keutamaan tugasan harian mengikut garis masa.",
    detail: "Gunakan senarai semak (To-Do List) dan asingkan tugasan penting vs mendesak. Elakkan sikap bertangguh kerja hingga menimbulkan keluh-kesah di saat akhir.",
    amalanKesihatan: "Contoh: Tetapkan sasaran menyelesaikan laporan klinikal sebelum jam 4.30 petang."
  },
  {
    id: 3,
    title: "Amalkan Pemikiran Positif",
    icon: Brain,
    color: "bg-indigo-50 text-indigo-700 border-indigo-200 hover:border-indigo-500",
    short: "Tukar pemikiran pesimistik kepada penyelesaian rasional.",
    detail: "Lihat cabaran kerja di wad atau klinik sebagai peluang meningkatkan kemahiran diri, bukannya bebanan peribadi yang disengajakan.",
    amalanKesihatan: "Contoh: Mengakui kepayahan kes rumit tetapi berfokus pada langkah rawatan terbaik."
  },
  {
    id: 4,
    title: "Praktis Teknik Relaksasi",
    icon: Heart,
    color: "bg-emerald-50 text-emerald-700 border-emerald-200 hover:border-emerald-500",
    short: "Lakukan pernafasan dalaman & regangan otot.",
    detail: "Lakukan latihan pernafasan 4-7-8 atau regangan fizikal di meja kerja setiap 2 jam untuk mengendurkan ketegangan urat dan degupan jantung.",
    amalanKesihatan: "Contoh: Melakukan regangan leher & pernafasan dalaman selama 3 minit sebelum bertemu pesakit seterusnya."
  },
  {
    id: 5,
    title: "Komunikasi Asertif (Berkesan)",
    icon: MessageSquare,
    color: "bg-cyan-50 text-cyan-700 border-cyan-200 hover:border-cyan-500",
    short: "Suarakan pendapat secara berhemah tanpa agresif.",
    detail: "Menyampaikan pandangan, batas keupayaan, dan kekeliruan tugas secara jelas dan menghormati rakan serta pihak pengurusan.",
    amalanKesihatan: "Contoh: 'Saya sedia membantu projek ini, tetapi saya perlukan panduan jadual tugas sedia ada.'"
  },
  {
    id: 6,
    title: "Menerima Kritikan Secara Terbuka",
    icon: Smile,
    color: "bg-amber-50 text-amber-700 border-amber-200 hover:border-amber-500",
    short: "Anggap teguran pengurusan sebagai pembaikan mutu kerja.",
    detail: "Memisahkan antara teguran profesional terhadap tugasan dengan nilai peribadi diri. Minta panduan penambahbaikan secara matang.",
    amalanKesihatan: "Contoh: 'Terima kasih atas teguran audit ini, saya akan perbaiki format borang sokongan.'"
  },
  {
    id: 7,
    title: "Urus Kemarahan Secara Profesional",
    icon: ShieldAlert,
    color: "bg-rose-50 text-rose-700 border-rose-200 hover:border-rose-500",
    short: "Bertenang & elakkan membuat keputusan melulu sewaktu marah.",
    detail: "Gunakan teknik 'Count to 10' atau jarakkan diri sebentar dari situasi tegang sebelum memberi respon kepada pesakit atau rakan.",
    amalanKesihatan: "Contoh: Minum air kosong dan mengambil nafas panjang apabila berdepan pesakit provokatif."
  },
  {
    id: 8,
    title: "Bina Kemahiran Penyelesaian Konflik",
    icon: Sparkles,
    color: "bg-purple-50 text-purple-700 border-purple-200 hover:border-purple-500",
    short: "Fokus pada penyelesaian isu, bukan menyalahkan individu.",
    detail: "Mencari jalan tengah (win-win solution) apabila berlaku perbezaan pendapat teknikal di pejabat/wad.",
    amalanKesihatan: "Contoh: Berbincang secara peribadi dengan rakan syif untuk menyusun jadual bertukar giliran."
  },
  {
    id: 9,
    title: "Kemahiran Penyelesaian Masalah",
    icon: CheckCircle,
    color: "bg-teal-50 text-teal-800 border-teal-200 hover:border-teal-600",
    short: "Pecahkan masalah besar kepada langkah kecil terurus.",
    detail: "Kenal pasti punca sebenar (root cause) isu kerja, senaraikan pilihan tindakan, dan nilai kebaikan/keburukan setiap pilihan.",
    amalanKesihatan: "Contoh: Menggunakan rajah sebab-akibat bagi menangani isu kelewatan pendaftaran pesakit."
  },
  {
    id: 10,
    title: "Gaya Hidup & Pemakanan Sihat",
    icon: Heart,
    color: "bg-slate-100 text-slate-800 border-slate-300 hover:border-slate-600",
    short: "Jaga tidur, pemakanan seimbang, & senaman harian.",
    detail: "Nutrisi seimbang dan tidur cukup (7-8 jam) adalah perisai paling asas dalam menentang kelesuan fizikal dan simptom kemurungan.",
    amalanKesihatan: "Contoh: Kurangkan kafein berlebihan sewaktu syif malam dan lakukan aktiviti fizikal 150 minit seminggu."
  }
];

export default function TenTipsView({ isMuted }: TenTipsViewProps) {
  const [selectedTip, setSelectedTip] = useState<TipDetail | null>(null);

  const openTip = (tip: TipDetail) => {
    soundEffects.click(isMuted);
    setSelectedTip(tip);
  };

  const closeTip = () => {
    soundEffects.click(isMuted);
    setSelectedTip(null);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-teal-800 to-emerald-900 text-white p-6 rounded-2xl shadow-lg flex items-center justify-between">
        <div>
          <h3 className="text-xl font-bold font-serif mb-1">10 Kemahiran Pengurusan Stres Pekerja</h3>
          <p className="text-xs text-teal-100">Tekan mana-mana kad tips di bawah untuk melihat panduan amalan klinikal terperinci.</p>
        </div>
        <span className="bg-white/20 px-3 py-1 rounded-full text-xs font-mono font-bold">10/10 Tips</span>
      </div>

      {/* Grid of 10 Tips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
        {tipsList.map((tip) => {
          const Icon = tip.icon;
          return (
            <div
              key={tip.id}
              onClick={() => openTip(tip)}
              className={`p-5 rounded-2xl border transition-all duration-300 cursor-pointer shadow-sm hover:shadow-md hover:-translate-y-1 flex flex-col justify-between ${tip.color}`}
            >
              <div>
                <div className="flex items-center justify-between mb-3">
                  <span className="w-8 h-8 rounded-full bg-white font-black text-xs flex items-center justify-center shadow-sm border border-slate-200">
                    {tip.id}
                  </span>
                  <Icon className="w-5 h-5 opacity-80" />
                </div>
                <h4 className="font-bold text-sm mb-1 line-clamp-2 leading-tight">{tip.title}</h4>
                <p className="text-xs opacity-90 line-clamp-2 leading-relaxed">{tip.short}</p>
              </div>
              <div className="mt-4 pt-2 border-t border-black/5 flex items-center justify-between text-[11px] font-bold">
                <span>Panduan Lanjut</span>
                <ChevronRight className="w-4 h-4" />
              </div>
            </div>
          );
        })}
      </div>

      {/* Detail Modal */}
      {selectedTip && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-fadeIn">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 md:p-8 shadow-2xl relative border border-slate-100">
            <button
              onClick={closeTip}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-full transition"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-4">
              <span className="w-10 h-10 rounded-full bg-teal-100 text-teal-800 font-black text-lg flex items-center justify-center shadow-inner">
                {selectedTip.id}
              </span>
              <div>
                <h4 className="text-xl font-bold text-slate-900 font-serif">{selectedTip.title}</h4>
                <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider">Kemahiran Daya Tindak (Coping Skill)</p>
              </div>
            </div>

            <div className="space-y-4 text-slate-700 text-sm leading-relaxed border-t border-slate-100 pt-4">
              <div>
                <strong className="block text-slate-900 font-semibold mb-1">Penerangan Modul:</strong>
                <p>{selectedTip.detail}</p>
              </div>

              <div className="bg-teal-50 border border-teal-200 p-4 rounded-xl text-teal-900">
                <strong className="block font-bold text-xs uppercase tracking-wider text-teal-800 mb-1">
                  Aplikasi Tempat Kerja (JKN Kedah):
                </strong>
                <p className="text-xs italic">{selectedTip.amalanKesihatan}</p>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-100 text-right">
              <button
                onClick={closeTip}
                className="px-6 py-2.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl text-sm transition"
              >
                Faham & Tutup
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
