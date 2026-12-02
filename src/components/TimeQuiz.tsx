import React, { useState, useMemo } from 'react';
import { X, Trophy, CheckCircle2, XCircle, RotateCcw, ArrowRight } from 'lucide-react';
import { QUIZ_QUESTIONS } from '../data/quizData';

interface TimeQuizProps {
  initialEraFilter?: string;
  onClose: () => void;
  onJumpRelatedDecade: (decade: number) => void;
}

export const TimeQuiz: React.FC<TimeQuizProps> = ({
  initialEraFilter = 'All',
  onClose,
  onJumpRelatedDecade
}) => {
  const [eraFilter, setEraFilter] = useState<string>(initialEraFilter);
  const [difficulty, setDifficulty] = useState<'All' | 'Explorer' | 'Scholar' | 'Archivist'>('All');
  const [qIndex, setQIndex] = useState(0);
  const [selectedOpt, setSelectedOpt] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [answeredCount, setAnsweredCount] = useState(0);
  const [bestScore, setBestScore] = useState<number>(() => {
    try {
      return Number(localStorage.getItem('timeshift_quiz_best') || '0');
    } catch {
      return 0;
    }
  });

  const questions = useMemo(() => {
    const filtered = QUIZ_QUESTIONS.filter((q) => {
      const matchEra = eraFilter === 'All' || q.eraTag === eraFilter;
      const matchDiff = difficulty === 'All' || q.difficulty === difficulty;
      return matchEra && matchDiff;
    });
    return filtered.length > 0 ? filtered : QUIZ_QUESTIONS;
  }, [eraFilter, difficulty]);

  const safeIdx = qIndex % questions.length;
  const currentQ = questions[safeIdx];
  const isFinished = answeredCount >= questions.length;

  const handleChoose = (idx: number) => {
    if (selectedOpt !== null) return;
    setSelectedOpt(idx);
    const nextAnswered = answeredCount + 1;
    setAnsweredCount(nextAnswered);
    if (idx === currentQ.correctIndex) {
      const nextScore = score + 1;
      setScore(nextScore);
      if (nextScore > bestScore) {
        setBestScore(nextScore);
        try {
          localStorage.setItem('timeshift_quiz_best', String(nextScore));
        } catch {}
      }
    }
  };

  const resetQuiz = () => {
    setQIndex(0);
    setSelectedOpt(null);
    setScore(0);
    setAnsweredCount(0);
  };

  return (
    <div
      className="fixed inset-0 z-[70] flex items-center justify-center bg-black/80 px-4 py-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="glass-panel-gold max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl p-6 sm:p-8"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
          <div>
            <span className="font-chrono text-[11px] uppercase tracking-widest text-amber-300">
              INTERACTIVE TIME TRAVEL QUIZ
            </span>
            <h2 className="mt-1 font-display text-2xl font-bold text-white">
              Test Your Chrono-Knowledge
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close Quiz"
            className="rounded-lg p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Filters & Score */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap gap-2">
            <select
              value={eraFilter}
              onChange={(e) => {
                setEraFilter(e.target.value);
                resetQuiz();
              }}
              aria-label="Filter Quiz Era"
              className="rounded-xl border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="All">All Historical Eras</option>
              <option value="Before Humanity">Before Humanity</option>
              <option value="Four Yugas">Four Yugas</option>
              <option value="India Through the Ages">India Through the Ages</option>
              <option value="World Timeline">World Timeline</option>
              <option value="Future Earth">Future Earth</option>
            </select>

            <select
              value={difficulty}
              onChange={(e) => {
                setDifficulty(e.target.value as typeof difficulty);
                resetQuiz();
              }}
              aria-label="Select Difficulty"
              className="rounded-xl border border-white/15 bg-black/60 px-3 py-1.5 text-xs text-slate-200 focus:outline-none"
            >
              <option value="All">All Difficulties</option>
              <option value="Explorer">Explorer (Easy)</option>
              <option value="Scholar">Scholar (Medium)</option>
              <option value="Archivist">Archivist (Hard)</option>
            </select>
          </div>

          <div className="flex items-center gap-3 font-chrono text-xs">
            <span className="text-amber-300">
              Score: <strong>{score}</strong> / {questions.length}
            </span>
            <span className="inline-flex items-center gap-1 rounded-full bg-amber-500/15 px-2.5 py-1 text-amber-200">
              <Trophy className="h-3.5 w-3.5" />
              Best: {bestScore}
            </span>
          </div>
        </div>

        {isFinished && selectedOpt === null ? (
          <div className="mt-8 rounded-2xl border border-amber-400/35 bg-black/40 p-6 text-center">
            <Trophy className="mx-auto h-10 w-10 text-amber-300" />
            <h3 className="mt-3 font-display text-2xl font-bold text-white">
              Expedition Complete!
            </h3>
            <p className="mt-2 text-sm text-slate-300">
              You scored <strong className="text-amber-300">{score}</strong> out of{' '}
              <strong>{questions.length}</strong> in this set.
            </p>
            <button
              type="button"
              onClick={resetQuiz}
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-amber-400 px-5 py-2.5 text-xs font-bold text-slate-950 hover:bg-amber-300"
            >
              <RotateCcw className="h-4 w-4" />
              <span>Play Again</span>
            </button>
          </div>
        ) : (
          <div className="mt-6">
            <div className="flex items-center justify-between font-chrono text-xs text-slate-400">
              <span>
                Question {safeIdx + 1} of {questions.length} · {currentQ.eraTag}
              </span>
              <span className="rounded bg-white/10 px-2 py-0.5 text-sky-300">
                {currentQ.difficulty}
              </span>
            </div>

            <h3 className="mt-3 font-display text-lg font-semibold leading-snug text-white sm:text-xl">
              {currentQ.question}
            </h3>

            <div className="mt-4 space-y-2.5">
              {currentQ.options.map((opt, idx) => {
                const chosen = selectedOpt === idx;
                const isRight = idx === currentQ.correctIndex;
                let style =
                  'border-white/15 bg-white/[0.04] text-slate-200 hover:border-amber-400/50';
                if (selectedOpt !== null) {
                  if (isRight) {
                    style = 'border-emerald-400 bg-emerald-500/20 text-emerald-100';
                  } else if (chosen) {
                    style = 'border-rose-400 bg-rose-500/20 text-rose-100';
                  } else {
                    style = 'border-white/10 bg-black/30 text-slate-500';
                  }
                }
                return (
                  <button
                    key={idx}
                    type="button"
                    disabled={selectedOpt !== null}
                    onClick={() => handleChoose(idx)}
                    className={`flex w-full items-center justify-between gap-3 rounded-xl border p-3.5 text-left text-sm transition ${style}`}
                  >
                    <span>{opt}</span>
                    {selectedOpt !== null && isRight && (
                      <CheckCircle2 className="h-4.5 w-4.5 shrink-0 text-emerald-300" />
                    )}
                    {selectedOpt !== null && chosen && !isRight && (
                      <XCircle className="h-4.5 w-4.5 shrink-0 text-rose-300" />
                    )}
                  </button>
                );
              })}
            </div>

            {selectedOpt !== null && (
              <div className="mt-5 rounded-2xl border border-sky-400/30 bg-sky-950/25 p-4">
                <div className="font-chrono text-xs font-semibold text-sky-300">
                  {selectedOpt === currentQ.correctIndex ? 'CORRECT CHRONO-MATCH' : 'HISTORICAL CORRECTION'}
                </div>
                <p className="mt-1 text-xs leading-relaxed text-slate-200 sm:text-sm">
                  {currentQ.explanation}
                </p>
                <div className="mt-2 text-[11px] text-slate-400">
                  Reference: {currentQ.sourceLabel}
                </div>

                <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
                  {currentQ.relatedDecade !== undefined ? (
                    <button
                      type="button"
                      onClick={() => {
                        onJumpRelatedDecade(currentQ.relatedDecade!);
                        onClose();
                      }}
                      className="text-xs font-medium text-amber-300 hover:underline"
                    >
                      Visit this Era in Decade Engine →
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={() => {
                      if (answeredCount >= questions.length) {
                        setSelectedOpt(null);
                      } else {
                        setQIndex((i) => i + 1);
                        setSelectedOpt(null);
                      }
                    }}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-amber-400 px-4 py-2 text-xs font-bold text-slate-950 hover:bg-amber-300"
                  >
                    <span>
                      {answeredCount >= questions.length ? 'Finish Quiz' : 'Next Question'}
                    </span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
