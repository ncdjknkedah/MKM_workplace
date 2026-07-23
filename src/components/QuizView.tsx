import { QuizAnswers } from '../types';
import { questionBank } from '../data/questionBank';
import { soundEffects } from '../utils/audioUtils';
import { CheckCircle2, HelpCircle, AlertCircle, BookOpen } from 'lucide-react';

interface QuizViewProps {
  quizType: 'pretest' | 'posttest';
  answers: QuizAnswers;
  setAnswers: (fn: (prev: QuizAnswers) => QuizAnswers) => void;
  isMuted: boolean;
  showReviewMode?: boolean;
}

export default function QuizView({ quizType, answers, setAnswers, isMuted, showReviewMode }: QuizViewProps) {
  const answeredCount = Object.keys(answers).length;
  const totalQuestions = questionBank.length;

  const handleSelect = (questionIndex: number, optionIndex: number) => {
    soundEffects.select(isMuted);
    setAnswers((prev) => ({
      ...prev,
      [questionIndex]: optionIndex
    }));
  };

  return (
    <div className="space-y-6 max-w-4xl mx-auto">
      {/* Quiz Progress & Info Header */}
      <div className="bg-gradient-to-r from-teal-800 to-teal-900 text-white p-6 rounded-2xl shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-widest text-teal-300 px-2.5 py-1 bg-white/10 rounded-full inline-block mb-1">
            {quizType === 'pretest' ? 'Ujian Pra Pengetahuan' : 'Ujian Penilaian Akhir (Post-Test)'}
          </span>
          <h3 className="text-xl font-bold font-serif">15 Soalan Objektif Kefahaman</h3>
          <p className="text-xs text-teal-100 mt-0.5">
            {quizType === 'posttest'
              ? 'Markah kelulusan minimum: 80% (12 / 15 soalan betul)'
              : 'Menilai tahap pengetahuan awal kakitangan sebelum modul.'}
          </p>
        </div>

        <div className="bg-white/10 backdrop-blur-md px-4 py-2 rounded-xl border border-white/20 text-center sm:text-right flex-shrink-0">
          <span className="text-xs text-teal-200 uppercase font-bold block">Status Dijawab</span>
          <span className="text-2xl font-black font-mono">
            {answeredCount} <span className="text-sm font-normal text-teal-300">/ {totalQuestions}</span>
          </span>
        </div>
      </div>

      {/* Questions List */}
      <div className="space-y-6">
        {questionBank.map((qItem, idx) => {
          const selectedOption = answers[idx];
          const isAnswered = selectedOption !== undefined;
          const isCorrect = isAnswered && selectedOption === qItem.a;

          return (
            <div
              key={idx}
              className={`bg-white p-6 md:p-8 rounded-3xl border transition-all duration-300 shadow-sm ${
                isAnswered
                  ? 'border-teal-300 ring-1 ring-teal-200'
                  : 'border-slate-200/80 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start gap-3 mb-6 pb-4 border-b border-slate-100">
                <span className="w-8 h-8 rounded-xl bg-teal-100 text-teal-800 font-bold font-mono text-sm flex items-center justify-center flex-shrink-0 mt-0.5 shadow-sm">
                  {idx + 1}
                </span>
                <div className="flex-1">
                  <h4 className="text-base md:text-lg font-bold text-slate-900 leading-snug">
                    {qItem.q}
                  </h4>
                  {showReviewMode && isAnswered && (
                    <span
                      className={`inline-flex items-center gap-1 text-xs font-bold px-2.5 py-0.5 rounded-full mt-2 ${
                        isCorrect ? 'bg-emerald-100 text-emerald-800' : 'bg-rose-100 text-rose-800'
                      }`}
                    >
                      {isCorrect ? (
                        <>
                          <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" /> Jawapan Betul
                        </>
                      ) : (
                        <>
                          <AlertCircle className="w-3.5 h-3.5 text-rose-600" /> Jawapan Kurang Tepat
                        </>
                      )}
                    </span>
                  )}
                </div>
              </div>

              {/* Options */}
              <div className="space-y-3">
                {qItem.options.map((optionText, optIdx) => {
                  const isOptionSelected = selectedOption === optIdx;
                  const isActualCorrect = qItem.a === optIdx;

                  let styleClass = 'bg-slate-50 border-slate-200/90 text-slate-700 hover:bg-slate-100/80';

                  if (showReviewMode) {
                    if (isActualCorrect) {
                      styleClass = 'bg-emerald-50 border-emerald-500 text-emerald-950 font-medium ring-2 ring-emerald-400/30';
                    } else if (isOptionSelected && !isActualCorrect) {
                      styleClass = 'bg-rose-50 border-rose-400 text-rose-950 font-medium line-through opacity-80';
                    }
                  } else if (isOptionSelected) {
                    styleClass = 'bg-teal-50 border-teal-500 text-teal-950 font-semibold ring-2 ring-teal-400/30 shadow-sm';
                  }

                  return (
                    <button
                      key={optIdx}
                      onClick={() => handleSelect(idx, optIdx)}
                      className={`w-full text-left p-4 rounded-xl border transition-all text-sm md:text-base flex items-start gap-3 ${styleClass}`}
                    >
                      <span className="mt-0.5 flex-shrink-0">
                        {isOptionSelected ? (
                          <CheckCircle2 className="w-5 h-5 text-teal-600 fill-teal-100" />
                        ) : (
                          <HelpCircle className="w-5 h-5 text-slate-300" />
                        )}
                      </span>
                      <span className="flex-1 leading-relaxed">{optionText}</span>
                    </button>
                  );
                })}
              </div>

              {/* Explanation Note in Review Mode */}
              {showReviewMode && qItem.explanation && (
                <div className="mt-4 p-4 bg-teal-50/80 border border-teal-200 rounded-2xl text-xs text-teal-900 flex items-start gap-2.5">
                  <BookOpen className="w-4 h-4 text-teal-700 flex-shrink-0 mt-0.5" />
                  <div>
                    <strong className="block font-bold text-teal-950 mb-0.5">Nota Penjelasan Modul:</strong>
                    <p className="leading-relaxed">{qItem.explanation}</p>
                  </div>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
