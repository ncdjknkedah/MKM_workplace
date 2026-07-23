import { useState, useEffect } from 'react';
import { UserData, QuizAnswers } from './types';
import { slides } from './data/slidesData';
import { questionBank } from './data/questionBank';

// Components
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';
import RegistrationForm from './components/RegistrationForm';
import QuizView from './components/QuizView';
import ResultView from './components/ResultView';
import BreathingWidget from './components/BreathingWidget';
import MitosFaktaView from './components/MitosFaktaView';
import TenTipsView from './components/TenTipsView';
import InteractiveScenario from './components/InteractiveScenario';
import EustressDistressView from './components/EustressDistressView';
import LetsTalkView from './components/LetsTalkView';

import { 
  Quote, Heart, Users, ShieldAlert, Award, FileText, 
  ExternalLink, ArrowRight, Info, AlertTriangle, UserCheck, 
  BookOpen, Building2, CheckCircle2, Sparkles, Brain
} from 'lucide-react';
import { soundEffects } from './utils/audioUtils';

export default function App() {
  const [currentSlide, setCurrentSlide] = useState<number>(0);
  const [visitedSlides, setVisitedSlides] = useState<Set<number>>(new Set([0]));
  const [isSidebarOpen, setIsSidebarOpen] = useState<boolean>(false); // Hidden by default as requested!
  const [textSizeMultiplier, setTextSizeMultiplier] = useState<number>(100);
  const [isMuted, setIsMuted] = useState<boolean>(false);
  const [showReviewMode, setShowReviewMode] = useState<boolean>(false);

  // User Profile State with localStorage persistence
  const [userData, setUserData] = useState<UserData>(() => {
    try {
      const saved = localStorage.getItem('jkn_kedah_user_data');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore storage errors
    }
    return {
      courseName: 'Modul Kesihatan Mental di Tempat Kerja',
      nama: '',
      ic: '',
      jawatan: '',
      email: '',
      jabatan: '',
      daerah: '',
      preTestScore: null,
      postTestScore: null
    };
  });

  const [preTestAnswers, setPreTestAnswers] = useState<QuizAnswers>(() => {
    try {
      const saved = localStorage.getItem('jkn_kedah_pretest');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return {};
  });

  const [postTestAnswers, setPostTestAnswers] = useState<QuizAnswers>(() => {
    try {
      const saved = localStorage.getItem('jkn_kedah_posttest');
      if (saved) return JSON.parse(saved);
    } catch {
      // Ignore
    }
    return {};
  });

  const [moduleStartTime] = useState<number>(Date.now());

  // Modal State
  const [modal, setModal] = useState<{
    isOpen: boolean;
    title: string;
    message: string;
    iconType: string;
  }>({
    isOpen: false,
    title: '',
    message: '',
    iconType: 'info'
  });

  // Save progress to local storage
  useEffect(() => {
    try {
      localStorage.setItem('jkn_kedah_user_data', JSON.stringify(userData));
    } catch {
      // Ignore
    }
  }, [userData]);

  useEffect(() => {
    try {
      localStorage.setItem('jkn_kedah_pretest', JSON.stringify(preTestAnswers));
    } catch {
      // Ignore
    }
  }, [preTestAnswers]);

  useEffect(() => {
    try {
      localStorage.setItem('jkn_kedah_posttest', JSON.stringify(postTestAnswers));
    } catch {
      // Ignore
    }
  }, [postTestAnswers]);

  // Track visited slides
  useEffect(() => {
    setVisitedSlides((prev) => new Set(prev).add(currentSlide));
    // Scroll content container to top on slide change
    const mainEl = document.getElementById('main-scroll-container');
    if (mainEl) mainEl.scrollTop = 0;
  }, [currentSlide]);

  const showModal = (title: string, message: string, iconType = 'info') => {
    soundEffects.select(isMuted);
    setModal({
      isOpen: true,
      title,
      message,
      iconType
    });
  };

  const closeModal = () => {
    soundEffects.click(isMuted);
    setModal((prev) => ({ ...prev, isOpen: false }));
  };

  const jumpToSlide = (index: number) => {
    const s = slides[currentSlide];

    if (s.type === 'result' && index !== slides.length - 1) {
      showModal('Peringatan', 'Sila tekan butang "Ulang Mula Modul" untuk memulakan semula.');
      return;
    }

    if (index > 1 && !userData.nama) {
      showModal(
        'Pendaftaran Diperlukan',
        'Sila lengkapkan maklumat borang pendaftaran anda terlebih dahulu sebelum meneruskan.',
        'user-edit'
      );
      return;
    }

    if (index > 3 && userData.preTestScore === null) {
      showModal(
        'Ujian Pra Diperlukan',
        'Sila jawab keseluruhan soalan Ujian Pra terlebih dahulu untuk mengukur tahap pengetahuan awal anda.',
        'pencil'
      );
      return;
    }

    setCurrentSlide(index);
  };

  const nextSlide = () => {
    const current = slides[currentSlide];

    // Form Validation
    if (current.type === 'form') {
      if (
        !userData.nama.trim() ||
        !userData.ic.trim() ||
        !userData.email.trim() ||
        !userData.jawatan.trim() ||
        !userData.jabatan.trim() ||
        !userData.daerah.trim()
      ) {
        showModal(
          'Borang Tidak Lengkap',
          'Sila isi dan lengkapkan semua ruangan maklumat yang diwajibkan (*).',
          'alert'
        );
        return;
      }

      if (userData.ic.length !== 14) {
        showModal(
          'Format No. IC Salah',
          'Sila pastikan No. Kad Pengenalan anda mempunyai format yang sah (contoh: 880101-02-5555).',
          'card'
        );
        return;
      }

      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(userData.email)) {
        showModal(
          'Format E-mel Salah',
          'Sila pastikan anda memasukkan alamat e-mel peribadi/pejabat yang sah.',
          'mail'
        );
        return;
      }
    }

    // Pretest Validation
    if (current.id === 'pretest') {
      if (Object.keys(preTestAnswers).length < questionBank.length) {
        let scoreCount = 0;
        questionBank.forEach((q, i) => {
          if (preTestAnswers[i] === q.a) scoreCount++;
        });
        setUserData((prev) => ({
          ...prev,
          preTestScore: Math.round((scoreCount / questionBank.length) * 100)
        }));

        showModal(
          'Ujian Belum Lengkap',
          'Peringatan: Anda dikehendaki untuk menjawab kesemua 15 soalan Ujian Pra sebelum dibenarkan mengakses nota modul.',
          'clipboard'
        );
        return;
      } else {
        let scoreCount = 0;
        questionBank.forEach((q, i) => {
          if (preTestAnswers[i] === q.a) scoreCount++;
        });
        setUserData((prev) => ({
          ...prev,
          preTestScore: Math.round((scoreCount / questionBank.length) * 100)
        }));
      }
    }

    // Posttest Validation
    if (current.id === 'posttest') {
      if (Object.keys(postTestAnswers).length < questionBank.length) {
        showModal(
          'Ujian Belum Lengkap',
          'Peringatan: Anda mesti menanda jawapan untuk kesemua 15 soalan Penilaian Akhir ini untuk melihat keputusan.',
          'clipboard'
        );
        return;
      }
    }

    if (currentSlide < slides.length - 1) {
      setCurrentSlide((prev) => prev + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setCurrentSlide((prev) => prev - 1);
    }
  };

  const resetModule = () => {
    soundEffects.click(isMuted);
    localStorage.removeItem('jkn_kedah_user_data');
    localStorage.removeItem('jkn_kedah_pretest');
    localStorage.removeItem('jkn_kedah_posttest');

    setUserData({
      courseName: 'Modul Kesihatan Mental di Tempat Kerja',
      nama: '',
      ic: '',
      jawatan: '',
      email: '',
      jabatan: '',
      daerah: '',
      preTestScore: null,
      postTestScore: null
    });
    setPreTestAnswers({});
    setPostTestAnswers({});
    setShowReviewMode(false);
    setVisitedSlides(new Set([0]));
    setCurrentSlide(0);
  };

  const currentSlideData = slides[currentSlide];

  return (
    <div
      className="min-h-screen bg-slate-50 text-slate-800 font-sans flex flex-col selection:bg-teal-500 selection:text-white"
      style={{ fontSize: `${textSizeMultiplier}%` }}
    >
      {/* Top Header Bar */}
      <Header
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        textSizeMultiplier={textSizeMultiplier}
        setTextSizeMultiplier={setTextSizeMultiplier}
        isMuted={isMuted}
        setIsMuted={setIsMuted}
        currentSlide={currentSlide}
        totalSlides={slides.length}
        chapterTitle={currentSlideData.chapter}
      />

      {/* Main Drawer Sidebar (Hidden by default) */}
      <Sidebar
        slides={slides}
        currentSlide={currentSlide}
        visitedSlides={visitedSlides}
        isSidebarOpen={isSidebarOpen}
        setIsSidebarOpen={setIsSidebarOpen}
        jumpToSlide={jumpToSlide}
        isMuted={isMuted}
      />

      {/* Main Scrollable Canvas */}
      <main
        id="main-scroll-container"
        className="flex-1 overflow-y-auto px-4 sm:px-8 lg:px-12 py-6 pb-28 scroll-smooth"
      >
        <div className="max-w-5xl mx-auto min-h-[75vh] flex flex-col justify-center">
          {/* Section Divider Header Slide */}
          {currentSlideData.type === 'header' && (
            <div className="text-center py-12 px-6 bg-gradient-to-br from-teal-900 via-teal-800 to-slate-900 text-white rounded-3xl shadow-2xl space-y-6 relative overflow-hidden">
              <div className="absolute -right-16 -bottom-16 opacity-10 text-[18rem] pointer-events-none">
                <Brain />
              </div>
              <span className="text-xs font-bold uppercase tracking-widest bg-teal-500/20 text-teal-300 border border-teal-400/30 px-4 py-1.5 rounded-full inline-block">
                {currentSlideData.chapter}
              </span>
              <h1 className="text-3xl sm:text-5xl font-bold font-serif leading-tight tracking-tight text-white drop-shadow-sm">
                {currentSlideData.title}
              </h1>
              <div className="w-24 h-1.5 bg-teal-400 mx-auto rounded-full shadow" />
              <p className="text-base sm:text-xl text-teal-100 max-w-2xl mx-auto font-light leading-relaxed">
                {currentSlideData.content}
              </p>
            </div>
          )}

          {/* Intro Slide */}
          {currentSlideData.type === 'intro' && (
            <div className="text-center space-y-6 py-6">
              <div className="flex flex-col items-center justify-center">
                <img
                  src="https://upload.wikimedia.org/wikipedia/commons/2/26/Coat_of_arms_of_Malaysia.svg"
                  alt="Jata Negara Malaysia"
                  className="h-24 sm:h-28 w-auto mb-3 drop-shadow-md"
                />
                <h2 className="text-base font-bold text-slate-800 uppercase tracking-widest">
                  Jabatan Kesihatan Negeri Kedah
                </h2>
                <p className="text-xs font-semibold text-teal-700 uppercase tracking-wider mt-0.5">
                  Unit Kawalan Penyakit Tidak Berjangkit (NCD)
                </p>
              </div>

              <div className="bg-white p-8 rounded-3xl shadow-xl border-t-8 border-teal-600 max-w-3xl mx-auto space-y-4">
                <h1 className="text-3xl sm:text-5xl font-black font-serif text-teal-950 leading-tight">
                  PENGURUSAN KESIHATAN MENTAL DI TEMPAT KERJA
                </h1>
                <p className="text-sm sm:text-base text-slate-600 leading-relaxed max-w-2xl mx-auto">
                  Modul pembelajaran interaktif ini diadaptasi daripada <em>Nota Poket Kesihatan Mental di Tempat Kerja</em> (Pusat Kecemerlangan Kesihatan Mental Kebangsaan - NCEMH, 2024). Modul ini bertujuan meningkatkan kesedaran, membasmi stigma, dan memupuk budaya kerja inklusif dalam kalangan warga kesihatan negeri Kedah.
                </p>
              </div>

              <div className="bg-teal-50 border border-teal-200 p-6 rounded-2xl max-w-3xl mx-auto text-left flex items-start gap-4 shadow-sm">
                <Sparkles className="w-8 h-8 text-teal-600 flex-shrink-0 mt-1" />
                <div>
                  <h4 className="font-bold text-teal-900 text-sm uppercase tracking-wider">
                    Utamakan Kesihatan Mental Kakitangan Kesihatan
                  </h4>
                  <p className="text-xs text-teal-800 mt-1 leading-relaxed">
                    Kakitangan yang sihat emosinya berupaya memberikan perkhidmatan kesihatan berkualiti tinggi dan berempati kepada masyarakat.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Form Slide */}
          {currentSlideData.type === 'form' && (
            <RegistrationForm userData={userData} setUserData={setUserData} />
          )}

          {/* Dashboard Slide */}
          {currentSlideData.type === 'dashboard' && (
            <div className="space-y-6">
              <div className="bg-gradient-to-r from-teal-900 via-teal-800 to-slate-900 text-white p-8 rounded-3xl shadow-xl flex flex-col sm:flex-row items-center justify-between gap-6">
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-teal-300">
                    Papan Pemuka Pembelajaran
                  </span>
                  <h2 className="text-2xl sm:text-3xl font-bold font-serif text-white mt-1">
                    Selamat Datang, {userData.nama || 'Peserta'}!
                  </h2>
                  <p className="text-xs text-teal-100 mt-1">
                    {userData.jabatan ? `${userData.jabatan} (${userData.daerah})` : 'Fasiliti Kesihatan JKN Kedah'}
                  </p>
                </div>

                <div className="bg-white/10 backdrop-blur-md px-6 py-4 rounded-2xl border border-white/20 text-center">
                  <span className="text-3xl font-black font-mono">
                    {Math.round((visitedSlides.size / slides.length) * 100)}%
                  </span>
                  <span className="text-[10px] font-bold uppercase tracking-widest block text-teal-200 mt-1">
                    Modul Selesai
                  </span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div
                  onClick={() => jumpToSlide(3)}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 text-base font-serif">1. Ujian Pra (Pre-Test)</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Status Skor:{' '}
                      {userData.preTestScore !== null ? (
                        <span className="font-bold text-emerald-600">{userData.preTestScore}%</span>
                      ) : (
                        <span className="text-rose-500 font-semibold">Belum Dijawab</span>
                      )}
                    </p>
                  </div>
                  <ArrowRight className="w-5 h-5 text-teal-600" />
                </div>

                <div
                  onClick={() => jumpToSlide(25)}
                  className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm hover:shadow-md transition cursor-pointer flex items-center justify-between"
                >
                  <div>
                    <h4 className="font-bold text-slate-900 text-base font-serif">2. Ujian Penilaian (Post-Test)</h4>
                    <p className="text-xs text-slate-500 mt-1">
                      Status Skor:{' '}
                      {userData.postTestScore !== null ? (
                        <span className="font-bold text-emerald-600">{userData.postTestScore}%</span>
                      ) : (
                        <span className="text-slate-400 font-semibold">Terkunci (Jawab Nota Bab)</span>
                      )}
                    </p>
                  </div>
                  <Award className="w-5 h-5 text-teal-600" />
                </div>
              </div>
            </div>
          )}

          {/* Quiz Slide */}
          {currentSlideData.type === 'quiz' && (
            <QuizView
              quizType={currentSlideData.id === 'pretest' ? 'pretest' : 'posttest'}
              answers={currentSlideData.id === 'pretest' ? preTestAnswers : postTestAnswers}
              setAnswers={currentSlideData.id === 'pretest' ? setPreTestAnswers : setPostTestAnswers}
              isMuted={isMuted}
              showReviewMode={showReviewMode}
            />
          )}

          {/* Interactive Breathing Tool Slide */}
          {currentSlideData.type === 'interactive-breathing' && (
            <BreathingWidget isMuted={isMuted} />
          )}

          {/* Mitos vs Fakta Flip Cards */}
          {currentSlideData.type === 'mitos-fakta' && (
            <MitosFaktaView isMuted={isMuted} />
          )}

          {/* 10 Tips Grid */}
          {currentSlideData.type === 'ten-tips' && (
            <TenTipsView isMuted={isMuted} />
          )}

          {/* Interactive Scenarios */}
          {currentSlideData.type === 'interactive-scenarios' && (
            <InteractiveScenario isMuted={isMuted} />
          )}

          {/* Eustress vs Distress Comparison */}
          {currentSlideData.type === 'eustress-distress' && (
            <EustressDistressView isMuted={isMuted} />
          )}

          {/* Let's TALK & HEAL 15555 */}
          {currentSlideData.type === 'lets-talk' && (
            <LetsTalkView isMuted={isMuted} />
          )}

          {/* Result Slide */}
          {currentSlideData.type === 'result' && (
            <ResultView
              userData={userData}
              setUserData={setUserData}
              postTestAnswers={postTestAnswers}
              moduleStartTime={moduleStartTime}
              isMuted={isMuted}
              resetModule={resetModule}
              setShowReviewMode={(val) => {
                setShowReviewMode(val);
                jumpToSlide(25); // Jump back to posttest quiz view for answer review
              }}
            />
          )}

          {/* Rujukan Slide */}
          {currentSlideData.type === 'rujukan' && (
            <div className="text-center py-8 space-y-6 max-w-2xl mx-auto">
              <div className="bg-white p-8 md:p-10 rounded-3xl shadow-xl border-t-8 border-teal-600 space-y-6">
                <div className="w-20 h-20 bg-teal-50 text-teal-700 rounded-full flex items-center justify-center text-4xl mx-auto shadow-inner">
                  <BookOpen className="w-10 h-10" />
                </div>
                <h3 className="text-2xl font-bold font-serif text-slate-900">
                  Bahan Rujukan Rasmi Modul KKM
                </h3>
                <p className="text-sm text-slate-600 leading-relaxed">
                  Sebelum menduduki Ujian Penilaian Akhir (Post-Test), anda digalakkan membaca secara terperinci dokumen <em>Nota Poket Kesihatan Mental di Tempat Kerja</em>.
                </p>

                <a
                  href="https://drive.google.com/file/d/1gZiiuax_IyQfMxBK4ZVpuUhwhshMkyHN/view?usp=sharing"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-3 px-8 py-4 bg-teal-700 hover:bg-teal-800 text-white font-bold text-base rounded-2xl shadow-lg transition transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="w-5 h-5" />
                  <span>Buka Nota Poket (Google Drive PDF)</span>
                </a>

                <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl text-xs text-amber-900 flex items-start text-left gap-2">
                  <Info className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" />
                  <p>
                    Dokumen ini dibuka di tab baharu. Selepas selesai membaca, kembali ke halaman ini dan tekan <strong>Seterusnya</strong> untuk memulakan soalan penilaian.
                  </p>
                </div>
              </div>
            </div>
          )}

          {/* Standard Content Slides */}
          {currentSlideData.type === 'content' && (
            <div className="space-y-6">
              <div className="border-b border-slate-200/80 pb-4">
                <span className="text-xs font-bold uppercase tracking-widest text-teal-700 bg-teal-100/80 px-3 py-1 rounded-full border border-teal-200">
                  {currentSlideData.chapter}
                </span>
                <h2 className="text-2xl sm:text-4xl font-bold text-slate-900 font-serif leading-tight mt-3">
                  {currentSlideData.title}
                </h2>
                {currentSlideData.subtitle && (
                  <p className="text-xs sm:text-sm text-slate-500 mt-1 font-medium">
                    {currentSlideData.subtitle}
                  </p>
                )}
              </div>

              {/* Dynamic Content Layout based on Title */}
              {currentSlideData.title.includes('Apa Itu Kesihatan Mental') && (
                <div className="space-y-6">
                  <div className="bg-white p-8 rounded-3xl shadow-md border-l-8 border-teal-600 space-y-4">
                    <div className="flex items-start gap-4">
                      <Quote className="w-10 h-10 text-teal-300 flex-shrink-0" />
                      <div>
                        <h3 className="text-xl font-bold text-teal-900 font-serif mb-2">Definisi WHO</h3>
                        <p className="text-base sm:text-lg font-serif italic text-slate-700 leading-relaxed">
                          "Kesihatan mental adalah satu keadaan di mana seseorang individu itu menyedari potensinya, boleh berdaya tindak terhadap stres kehidupan sehari-hari, boleh bekerja dengan produktif dan boleh menyumbang kepada masyarakat."
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-teal-50 border border-teal-200 p-6 rounded-2xl space-y-2">
                    <h4 className="font-bold text-teal-900 text-base flex items-center gap-2">
                      <Brain className="w-5 h-5 text-teal-600" />
                      Keseimbangan Mental & Fizikal
                    </h4>
                    <p className="text-sm text-slate-700 leading-relaxed">
                      Kesihatan mental tidak boleh dipisahkan daripada aspek kesejahteraan fizikal. Kedua-duanya saling bergantung dan mencetuskan persekitaran kerja yang produktif.
                    </p>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Ciri-ciri Kesihatan Mental') && (
                <div className="grid md:grid-cols-3 gap-6">
                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 border-t-8 border-emerald-500 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold">
                      <UserCheck className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-lg font-serif">Selesa Dengan Diri Sendiri</h4>
                    <ul className="text-xs text-slate-600 space-y-2">
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Menghargai kelebihan & terima kekurangan diri.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Bersikap realistik terhadap kelemahan.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Belajar daripada kegagalan.</li>
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 border-t-8 border-blue-500 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold">
                      <Users className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-lg font-serif">Selesa Dengan Orang Lain</h4>
                    <ul className="text-xs text-slate-600 space-y-2">
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Rasa dihargai & mempunyai persefahaman.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Memahami perbezaan pendapat rakan sekerja.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-blue-600" /> Mampu menyayangi & disayangi.</li>
                    </ul>
                  </div>

                  <div className="bg-white p-6 rounded-3xl shadow-sm border border-slate-200 border-t-8 border-purple-500 space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold">
                      <Sparkles className="w-6 h-6" />
                    </div>
                    <h4 className="font-bold text-slate-900 text-lg font-serif">Mampu Menangani Cabaran</h4>
                    <ul className="text-xs text-slate-600 space-y-2">
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> Menetapkan matlamat kerja yang realistik.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> Berani membuat keputusan sukar secara beretika.</li>
                      <li className="flex items-center gap-1.5"><CheckCircle2 className="w-3.5 h-3.5 text-purple-600" /> Mudah penyesuaian (Adaptability).</li>
                    </ul>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Statistik Beban') && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-teal-950 text-white p-8 rounded-3xl shadow-xl space-y-4">
                    <h3 className="text-2xl font-bold font-serif text-teal-200 border-b border-teal-800 pb-3">
                      Global (WHO)
                    </h3>
                    <div className="space-y-3">
                      <div className="bg-teal-900/80 p-4 rounded-2xl border border-teal-800">
                        <span className="text-3xl font-black font-mono text-amber-300">301 Juta</span>
                        <p className="text-xs text-teal-100 font-semibold uppercase mt-0.5">Mengalami Keresahan (Anxiety)</p>
                      </div>
                      <div className="bg-teal-900/80 p-4 rounded-2xl border border-teal-800">
                        <span className="text-3xl font-black font-mono text-cyan-300">280 Juta</span>
                        <p className="text-xs text-teal-100 font-semibold uppercase mt-0.5">Mengalami Kemurungan (Depression)</p>
                      </div>
                    </div>
                  </div>

                  <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl text-center space-y-4">
                    <h3 className="text-2xl font-bold font-serif text-slate-900 border-b border-slate-100 pb-3">
                      Krisis Malaysia (NHMS 2023)
                    </h3>
                    <div className="text-5xl font-black font-mono text-rose-600">4.6%</div>
                    <span className="text-sm font-bold text-slate-800 block">
                      Mencecah 1 JUTA Rakyat Malaysia Berumur 16+ Tahun
                    </span>
                    <p className="text-xs text-slate-600 leading-relaxed bg-slate-50 p-4 rounded-2xl border border-slate-200">
                      Angka ini telah meningkat 2 kali ganda berbanding rekod 2019 (2.3%).
                    </p>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Impak Toksik') && (
                <div className="bg-white p-8 rounded-3xl border border-slate-200 shadow-xl space-y-6">
                  <h3 className="text-xl font-bold font-serif text-slate-900 border-b border-slate-100 pb-3">
                    5 Tanda Keruntuhan Organisasi Akibat Risiko Psikososial
                  </h3>

                  <div className="grid sm:grid-cols-2 gap-4">
                    <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl">
                      <strong className="text-sm font-bold text-rose-900 block mb-1">1. Absenteeism & Presenteeism</strong>
                      <p className="text-xs text-rose-800">Permohonan Cuti Sakit (MC) berlebihan atau hadir tetapi tiada produktiviti.</p>
                    </div>

                    <div className="p-4 bg-amber-50 border border-amber-200 rounded-2xl">
                      <strong className="text-sm font-bold text-amber-900 block mb-1">2. Kadar Pusing Ganti (Turnover) Tinggi</strong>
                      <p className="text-xs text-amber-800">Kakitangan mahir meletakkan jawatan akibat persekitaran toksik.</p>
                    </div>

                    <div className="p-4 bg-purple-50 border border-purple-200 rounded-2xl">
                      <strong className="text-sm font-bold text-purple-900 block mb-1">3. Kejatuhan Produktiviti Total</strong>
                      <p className="text-xs text-purple-800">Mutu perkhidmatan kesihatan dan kepuasan pesakit merosot.</p>
                    </div>

                    <div className="p-4 bg-teal-50 border border-teal-200 rounded-2xl">
                      <strong className="text-sm font-bold text-teal-900 block mb-1">4. Keletihan Emosi & Burnout</strong>
                      <p className="text-xs text-teal-800">Sifat empati kakitangan luntur akibat kelesuan melampau.</p>
                    </div>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Punca dan Tanda-Tanda') && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md space-y-4">
                    <h4 className="font-bold text-slate-900 text-lg font-serif border-b border-slate-100 pb-2">
                      Punca Luaran vs Dalaman
                    </h4>
                    <div className="space-y-3 text-xs text-slate-700">
                      <div className="p-3 bg-blue-50 rounded-xl border border-blue-200">
                        <strong className="text-blue-900 font-bold block mb-1">Punca Luaran (Sekeliling):</strong>
                        Bebanan tugas melampau, konflik dengan ketua/rakan, ruang kerja bising/panas, dan kemerosotan status kewangan.
                      </div>
                      <div className="p-3 bg-indigo-50 rounded-xl border border-indigo-200">
                        <strong className="text-indigo-900 font-bold block mb-1">Punca Dalaman (Kendiri):</strong>
                        Pemikiran pesimistik, tabiat overthinking, rasa diri tidak berharga, dan ketakutan melampau terhadap kegagalan.
                      </div>
                    </div>
                  </div>

                  <div className="bg-slate-900 text-white p-6 rounded-3xl shadow-md space-y-4">
                    <h4 className="font-bold text-white text-lg font-serif border-b border-slate-800 pb-2">
                      Manifestasi Tanda Amaran
                    </h4>
                    <div className="grid grid-cols-2 gap-3 text-xs">
                      <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                        <strong className="text-rose-400 font-bold block mb-1">Fizikal:</strong>
                        Sakit kepala, sesak nafas, jantung laju, insomnia.
                      </div>
                      <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                        <strong className="text-amber-400 font-bold block mb-1">Emosi:</strong>
                        Mudah marah, sentiasa gelisah, rasa sunyi.
                      </div>
                      <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                        <strong className="text-cyan-400 font-bold block mb-1">Tingkah Laku:</strong>
                        Merokok berlebihan, bertindak melulu, kurang selera.
                      </div>
                      <div className="p-3 bg-slate-800 rounded-xl border border-slate-700">
                        <strong className="text-purple-400 font-bold block mb-1">Fikiran:</strong>
                        Kerap lupa, tumpuan merosot, overthinking.
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Panduan Peranan Pengurusan') && (
                <div className="grid md:grid-cols-2 gap-6">
                  <div className="bg-teal-950 text-white p-8 rounded-3xl shadow-xl space-y-4">
                    <h3 className="text-2xl font-bold font-serif text-teal-200 border-b border-teal-800 pb-3">
                      Peranan Majikan / Ketua
                    </h3>
                    <ul className="text-xs text-teal-100 space-y-3 leading-relaxed">
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" /> Kenal pasti awal tanda kelelahan emosi kakitangan.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" /> Promosi budaya inklusif & sokong permohonan rawatan.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-teal-400 flex-shrink-0 mt-0.5" /> Memimpin melalui teladan yang murni (Lead by example).</li>
                    </ul>
                  </div>

                  <div className="bg-amber-50 text-amber-950 p-8 rounded-3xl border border-amber-200 shadow-xl space-y-4">
                    <h3 className="text-2xl font-bold font-serif text-amber-900 border-b border-amber-300 pb-3">
                      Peranan Pekerja / Subordinat
                    </h3>
                    <ul className="text-xs text-amber-900 space-y-3 leading-relaxed">
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /> Jangan mulakan atau sebar khabar angin / gosip.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /> Jadi pendengar yang baik tanpa menghukum rakan.</li>
                      <li className="flex items-start gap-2"><CheckCircle2 className="w-4 h-4 text-amber-600 flex-shrink-0 mt-0.5" /> Hubungkan rakan tertekan kepada kaunselor / Talian HEAL 15555.</li>
                    </ul>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Strategi Sokongan Intervensi') && (
                <div className="space-y-4">
                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold text-2xl flex-shrink-0">
                      1
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Pencegahan (Prevention)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Merombak struktur tugas, mengurangkan risiko psikososial, dan menggalakkan saringan kesihatan mental berkala (seperti DASS / MySejahtera).
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold text-2xl flex-shrink-0">
                      2
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Promosi Kesedaran Terbuka</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Mewujudkan Sudut Minda Sihat, bengkel empati, dan membuka perbincangan tanpa prejudis di fasiliti bertugas.
                      </p>
                    </div>
                  </div>

                  <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-sm flex flex-col sm:flex-row items-center gap-4">
                    <div className="w-16 h-16 rounded-2xl bg-purple-100 text-purple-700 flex items-center justify-center font-bold text-2xl flex-shrink-0">
                      3
                    </div>
                    <div>
                      <h4 className="font-bold text-slate-900 text-lg font-serif">Program Return-to-Work (RTW)</h4>
                      <p className="text-xs text-slate-600 mt-1 leading-relaxed">
                        Penyesuaian penempatan kerja, jadual fleksibel, dan pelepasan masa bagi Sesi Terapi tanpa diskriminasi.
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {currentSlideData.title.includes('Kesimpulan') && (
                <div className="text-center py-8 space-y-6">
                  <h2 className="text-4xl sm:text-6xl font-black font-serif text-teal-950 leading-tight">
                    "Minda Sihat,<br />Prestasi Hebat"
                  </h2>

                  <div className="grid sm:grid-cols-2 gap-6 max-w-3xl mx-auto">
                    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md text-left space-y-2">
                      <h4 className="font-bold text-teal-900 text-base font-serif flex items-center gap-2">
                        <Sparkles className="w-5 h-5 text-teal-600" />
                        Kesejahteraan Bersama
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Penjagaan kesihatan mental di tempat kerja melindungi nyawa kakitangan dan memelihara kecekapan perkhidmatan kesihatan Kedah.
                      </p>
                    </div>

                    <div className="bg-white p-6 rounded-3xl border border-slate-200 shadow-md text-left space-y-2">
                      <h4 className="font-bold text-teal-900 text-base font-serif flex items-center gap-2">
                        <Users className="w-5 h-5 text-teal-600" />
                        Padamkan Stigma
                      </h4>
                      <p className="text-xs text-slate-600 leading-relaxed">
                        Hentikan khabar angin. Jadilah rakan sekerja yang sedia mendengar dengan empati. Hubungi Talian HEAL 15555 sekiranya memerlukan bantuan.
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>
      </main>

      {/* Floating Footer Navigation Bar */}
      <Footer
        currentSlide={currentSlide}
        totalSlides={slides.length}
        chapterTitle={currentSlideData.chapter}
        nextSlide={nextSlide}
        prevSlide={prevSlide}
        isMuted={isMuted}
        isResultSlide={currentSlideData.type === 'result'}
      />

      {/* Reusable Dialog Modal */}
      {modal.isOpen && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-xs z-50 flex items-center justify-center p-4 animate-fadeIn no-print">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 text-center space-y-4 shadow-2xl border border-slate-100">
            <div className="w-16 h-16 bg-teal-100 text-teal-700 rounded-full flex items-center justify-center text-3xl mx-auto shadow-inner">
              <Info className="w-8 h-8" />
            </div>
            <h3 className="text-xl font-bold font-serif text-slate-900">{modal.title}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{modal.message}</p>
            <button
              onClick={closeModal}
              className="w-full py-3 bg-teal-700 hover:bg-teal-800 text-white font-bold text-xs rounded-xl shadow-md transition"
            >
              Faham & Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
