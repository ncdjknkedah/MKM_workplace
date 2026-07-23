import { useEffect, useState, useRef, Dispatch, SetStateAction } from 'react';
import { UserData, QuizAnswers } from '../types';
import { questionBank } from '../data/questionBank';
import confetti from 'canvas-confetti';
import { soundEffects } from '../utils/audioUtils';
import { 
  Award, CheckCircle2, XCircle, Database, RotateCcw, 
  MailCheck, BookOpen, Clock, ShieldCheck, Sparkles 
} from 'lucide-react';

interface ResultViewProps {
  userData: UserData;
  setUserData: Dispatch<SetStateAction<UserData>>;
  postTestAnswers: QuizAnswers;
  moduleStartTime: number;
  isMuted: boolean;
  resetModule: () => void;
  setShowReviewMode: (val: boolean) => void;
}

const GOOGLE_SCRIPT_URL = 'https://script.google.com/macros/s/AKfycbwcHYCdSNxuSilsqGYtbgoYmHS5UftIkAkpKTiLvInTl9mr6l1ExkJa3i1FMr8NmNjR/exec';

export default function ResultView({
  userData,
  setUserData,
  postTestAnswers,
  moduleStartTime,
  isMuted,
  resetModule,
  setShowReviewMode
}: ResultViewProps) {
  const [submitStatus, setSubmitStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const hasSubmittedRef = useRef(false);

  // Calculate score
  let correctCount = 0;
  questionBank.forEach((q, i) => {
    if (postTestAnswers[i] === q.a) {
      correctCount++;
    }
  });

  const calculatedScore = Math.round((correctCount / questionBank.length) * 100);
  const passed = calculatedScore >= 80;

  useEffect(() => {
    // Update userData state with final post test score
    setUserData((prev) => ({
      ...prev,
      postTestScore: calculatedScore
    }));

    if (passed) {
      confetti({
        particleCount: 120,
        spread: 80,
        origin: { y: 0.6 }
      });
      soundEffects.fanfare(isMuted);
    }

    // Submit data to Google Sheet endpoint
    if (!hasSubmittedRef.current) {
      hasSubmittedRef.current = true;
      submitToGoogleSheets(calculatedScore, passed);
    }
  }, [calculatedScore, passed, isMuted]);

  const submitToGoogleSheets = async (finalScore: number, isPassed: boolean) => {
    setSubmitStatus('submitting');
    try {
      const timeSpentMinutes = Math.max(1, Math.round((Date.now() - moduleStartTime) / 60000));

      const formData = {
        attemptId: typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
        timestamp: new Date().toLocaleString('ms-MY', { timeZone: 'Asia/Kuala_Lumpur' }),
        courseName: userData.courseName || 'Modul Kesihatan Mental di Tempat Kerja',
        nama: userData.nama || 'Peserta',
        ic: userData.ic || '-',
        jawatan: userData.jawatan || '-',
        email: userData.email || '-',
        jabatan: userData.jabatan || '-',
        daerah: userData.daerah || '-',
        preTestScore: userData.preTestScore !== null ? Math.round(userData.preTestScore) : 0,
        postTestScore: finalScore,
        timeSpent: timeSpentMinutes,
        passed: isPassed ? 'YES' : 'NO'
      };

      const encodedData = encodeURIComponent(JSON.stringify(formData));
      const finalUrl = `${GOOGLE_SCRIPT_URL}?data=${encodedData}`;

      await fetch(finalUrl, {
        method: 'GET',
        mode: 'no-cors'
      });

      setSubmitStatus('success');
    } catch {
      setSubmitStatus('error');
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 animate-fadeIn">
      {/* Result Card Banner */}
      <div
        className={`bg-white p-8 md:p-12 rounded-3xl shadow-2xl border-t-[12px] text-center space-y-6 ${
          passed ? 'border-emerald-500' : 'border-rose-500'
        }`}
      >
        <div className="flex justify-center">
          <div
            className={`w-28 h-28 rounded-full flex items-center justify-center text-5xl shadow-xl border-4 ${
              passed
                ? 'bg-emerald-50 text-emerald-600 border-emerald-200'
                : 'bg-rose-50 text-rose-600 border-rose-200'
            }`}
          >
            {passed ? <Award className="w-14 h-14" /> : <XCircle className="w-14 h-14" />}
          </div>
        </div>

        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-slate-400 block mb-1">
            Keputusan Penilaian Akhir
          </span>
          <h2 className="text-3xl md:text-5xl font-black font-serif text-slate-900 tracking-tight">
            {passed ? 'TAHNIAH, ANDA LULUS!' : 'SILA CUBA LAGI'}
          </h2>
          <p className="text-base md:text-xl text-slate-600 mt-2 font-medium">
            Skor Penilaian Kompetensi Anda:{' '}
            <span
              className={`text-3xl md:text-4xl font-black font-mono ml-2 ${
                passed ? 'text-emerald-600' : 'text-rose-600'
              }`}
            >
              {calculatedScore}%
            </span>{' '}
            <span className="text-xs text-slate-400">({correctCount} / 15 soalan betul)</span>
          </p>
        </div>

        {/* Status Message */}
        {passed ? (
          <div className="bg-emerald-50 border border-emerald-200 rounded-2xl p-6 text-left text-emerald-950 space-y-2">
            <h4 className="font-bold text-lg flex items-center gap-2 text-emerald-900 font-serif">
              <Sparkles className="w-5 h-5 text-emerald-600" />
              Sijil Penyertaan Rasmi JKN Kedah
            </h4>
            <p className="text-sm text-emerald-800 leading-relaxed">
              Tahniah, <strong>{userData.nama || 'Peserta'}</strong>! Pencapaian anda telah direkodkan ke pangkalan data Unit NCD JKN Kedah. Sijil penyertaan rasmi dalam bentuk PDF akan dihantar terus ke alamat e-mel anda (<code>{userData.email}</code>) setelah pengesahan sistem.
            </p>
          </div>
        ) : (
          <div className="bg-rose-50 border border-rose-200 rounded-2xl p-6 text-left text-rose-950 space-y-2">
            <h4 className="font-bold text-lg flex items-center gap-2 text-rose-900 font-serif">
              <XCircle className="w-5 h-5 text-rose-600" />
              Had Kelulusan Minimum 80%
            </h4>
            <p className="text-sm text-rose-800 leading-relaxed">
              Sila ulang kaji silibus dan nota modul pengurusan kesihatan mental di dalam sistem, kemudian tekan butang di bawah untuk menduduki semula ujian penilaian.
            </p>
          </div>
        )}

        {/* Data Sync Badge */}
        <div className="bg-slate-50 border border-slate-200 p-4 rounded-xl flex items-center justify-between text-xs text-slate-600">
          <div className="flex items-center gap-2">
            <Database className="w-4 h-4 text-teal-600" />
            <span>Penyelarasan Pangkalan Data JKN Kedah:</span>
          </div>
          <span className="font-bold font-mono">
            {submitStatus === 'submitting' && 'Menghantar rekod...'}
            {submitStatus === 'success' && (
              <span className="text-emerald-700 flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Berjaya Disimpan
              </span>
            )}
            {submitStatus === 'error' && <span className="text-rose-600">Ralat Penghantaran (Mod Tempatan)</span>}
            {submitStatus === 'idle' && 'Sedia'}
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4 border-t border-slate-100">
          <button
            onClick={() => setShowReviewMode(true)}
            className="w-full sm:w-auto px-6 py-3.5 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold rounded-xl transition flex items-center justify-center gap-2 text-sm"
          >
            <BookOpen className="w-4 h-4 text-teal-700" />
            <span>Semak Jawapan Soalan</span>
          </button>

          <button
            onClick={resetModule}
            className="w-full sm:w-auto px-8 py-3.5 bg-teal-700 hover:bg-teal-800 text-white font-bold rounded-xl shadow-lg transition flex items-center justify-center gap-2 text-sm transform hover:-translate-y-0.5"
          >
            <RotateCcw className="w-4 h-4" />
            <span>Ulang Mula Modul</span>
          </button>
        </div>
      </div>
    </div>
  );
}
