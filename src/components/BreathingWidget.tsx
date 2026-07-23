import { useState, useEffect, useRef } from 'react';
import { Play, Pause, RotateCcw, HeartPulse, Sparkles, Volume2, VolumeX } from 'lucide-react';
import { soundEffects } from '../utils/audioUtils';

interface BreathingWidgetProps {
  isMuted: boolean;
}

type BreathPhase = 'idle' | 'inhale' | 'hold' | 'exhale';

export default function BreathingWidget({ isMuted }: BreathingWidgetProps) {
  const [phase, setPhase] = useState<BreathPhase>('idle');
  const [timer, setTimer] = useState<number>(0);
  const [cyclesCompleted, setCyclesCompleted] = useState<number>(0);
  const intervalRef = useRef<NodeJS.Timeout | null>(null);

  // 4-7-8 Technique: Inhale 4s, Hold 7s, Exhale 8s
  useEffect(() => {
    if (phase === 'idle') {
      if (intervalRef.current) clearInterval(intervalRef.current);
      setTimer(0);
      return;
    }

    let currentSeconds = 0;
    const phaseLimits = {
      inhale: 4,
      hold: 7,
      exhale: 8
    };

    intervalRef.current = setInterval(() => {
      currentSeconds += 1;
      setTimer(currentSeconds);

      if (phase === 'inhale' && currentSeconds >= phaseLimits.inhale) {
        setPhase('hold');
        setTimer(0);
        soundEffects.select(isMuted);
      } else if (phase === 'hold' && currentSeconds >= phaseLimits.hold) {
        setPhase('exhale');
        setTimer(0);
        soundEffects.select(isMuted);
      } else if (phase === 'exhale' && currentSeconds >= phaseLimits.exhale) {
        setCyclesCompleted((prev) => prev + 1);
        setPhase('inhale');
        setTimer(0);
        soundEffects.success(isMuted);
      }
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [phase, isMuted]);

  const startExercise = () => {
    soundEffects.click(isMuted);
    setPhase('inhale');
    setTimer(0);
  };

  const pauseExercise = () => {
    soundEffects.click(isMuted);
    setPhase('idle');
  };

  const resetExercise = () => {
    soundEffects.click(isMuted);
    setPhase('idle');
    setTimer(0);
    setCyclesCompleted(0);
  };

  const getPhaseText = () => {
    switch (phase) {
      case 'inhale':
        return 'Tarik Nafas Perlahan-lahan... (Melalui Hidung)';
      case 'hold':
        return 'Tahan Nafas... Bertenang...';
      case 'exhale':
        return 'Hembus Nafas Perlahan-lahan... (Melalui Mulut)';
      default:
        return 'Sedia Untuk Memulakan Latihan Pernafasan';
    }
  };

  const getPhaseColor = () => {
    switch (phase) {
      case 'inhale':
        return 'from-teal-500 to-emerald-500 text-white scale-125 shadow-teal-500/50';
      case 'hold':
        return 'from-cyan-600 to-teal-600 text-white scale-110 shadow-cyan-500/50';
      case 'exhale':
        return 'from-emerald-600 to-teal-700 text-white scale-90 shadow-emerald-500/50';
      default:
        return 'from-slate-100 to-slate-200 text-slate-700 scale-100 shadow-slate-300/30';
    }
  };

  return (
    <div className="bg-white/90 backdrop-blur-md border border-slate-200/80 rounded-3xl p-6 md:p-8 shadow-xl max-w-3xl mx-auto my-4">
      <div className="flex items-center justify-between border-b border-slate-100 pb-4 mb-6">
        <div className="flex items-center gap-3">
          <div className="p-3 bg-teal-100 text-teal-800 rounded-2xl">
            <HeartPulse className="w-7 h-7" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-slate-900 font-serif">Teknik Pernafasan 4-7-8</h3>
            <p className="text-xs text-slate-500">Latihan relaksasi saraf parasimpatetik untuk meredakan gelisah</p>
          </div>
        </div>
        <div className="flex items-center gap-2 bg-slate-100 px-3 py-1.5 rounded-full text-xs font-semibold text-slate-700">
          <Sparkles className="w-4 h-4 text-amber-500" />
          <span>Kitaran Selesai: {cyclesCompleted}</span>
        </div>
      </div>

      {/* Visual Pulsing Breathing Sphere */}
      <div className="flex flex-col items-center justify-center py-8">
        <div className="relative flex items-center justify-center w-64 h-64 md:w-72 md:h-72">
          {/* Animated Background Ring */}
          <div
            className={`absolute inset-0 rounded-full bg-gradient-to-tr transition-all duration-1000 blur-xl opacity-40 ${getPhaseColor()}`}
          />

          {/* Main Breathing Circle */}
          <div
            className={`relative w-48 h-48 md:w-56 md:h-56 rounded-full bg-gradient-to-tr flex flex-col items-center justify-center transition-all duration-1000 shadow-2xl ${getPhaseColor()}`}
          >
            <span className="text-3xl md:text-4xl font-black font-mono tracking-wider">
              {phase === 'idle' ? '4-7-8' : `${timer}s`}
            </span>
            <span className="text-xs font-semibold uppercase tracking-widest mt-1 opacity-90 px-3 text-center">
              {phase === 'idle' ? 'Tekan Mula' : phase}
            </span>
          </div>
        </div>

        {/* Dynamic Instruction Banner */}
        <div className="mt-6 text-center max-w-md">
          <p className="text-lg font-bold text-teal-900 min-h-[2.5rem] transition-all duration-300">
            {getPhaseText()}
          </p>
          <p className="text-xs text-slate-500 mt-1">
            Amalkan latihan ini selama 2 hingga 3 minit apabila berasa tertekan, marah, atau sebelum membuat keputusan sukar.
          </p>
        </div>

        {/* Controls */}
        <div className="flex items-center gap-4 mt-6">
          {phase === 'idle' ? (
            <button
              onClick={startExercise}
              className="flex items-center gap-2 px-6 py-3 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-lg shadow-teal-600/30 transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Play className="w-5 h-5 fill-current" />
              <span>Mula Latihan</span>
            </button>
          ) : (
            <button
              onClick={pauseExercise}
              className="flex items-center gap-2 px-6 py-3 bg-amber-600 hover:bg-amber-700 text-white font-bold rounded-xl shadow-lg shadow-amber-600/30 transition transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Pause className="w-5 h-5 fill-current" />
              <span>Henti Sementara</span>
            </button>
          )}

          <button
            onClick={resetExercise}
            className="flex items-center gap-2 px-4 py-3 bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold rounded-xl transition"
            title="Set Semula"
          >
            <RotateCcw className="w-5 h-5" />
            <span>Set Semula</span>
          </button>
        </div>
      </div>
    </div>
  );
}
