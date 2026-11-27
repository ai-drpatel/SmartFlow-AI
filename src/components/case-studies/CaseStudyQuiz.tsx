import React, { useState } from 'react';
import {
  HelpCircle,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Award,
  ArrowRight,
} from 'lucide-react';
import { CASE_STUDY_QUIZ_QUESTIONS } from '@/data/caseStudiesData';

export const CaseStudyQuiz: React.FC = () => {
  const [currentIdx, setCurrentIdx] = useState<number>(0);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [isAnswerSubmitted, setIsAnswerSubmitted] = useState<boolean>(false);
  const [score, setScore] = useState<number>(0);
  const [isCompleted, setIsCompleted] = useState<boolean>(false);

  const question = CASE_STUDY_QUIZ_QUESTIONS[currentIdx];

  const handleSelectOption = (idx: number) => {
    if (isAnswerSubmitted) return;
    setSelectedOption(idx);
  };

  const handleSubmit = () => {
    if (selectedOption === null || isAnswerSubmitted) return;
    setIsAnswerSubmitted(true);
    if (selectedOption === question.correctIndex) {
      setScore((prev) => prev + 1);
    }
  };

  const handleNext = () => {
    if (currentIdx < CASE_STUDY_QUIZ_QUESTIONS.length - 1) {
      setCurrentIdx(currentIdx + 1);
      setSelectedOption(null);
      setIsAnswerSubmitted(false);
    } else {
      setIsCompleted(true);
    }
  };

  const handleRestart = () => {
    setCurrentIdx(0);
    setSelectedOption(null);
    setIsAnswerSubmitted(false);
    setScore(0);
    setIsCompleted(false);
  };

  return (
    <div className="bg-glass-card rounded-2xl p-5 md:p-6 border border-border-subtle shadow-xl space-y-5">
      <div className="flex items-center justify-between border-b border-border-subtle/70 pb-3">
        <div className="flex items-center gap-2">
          <HelpCircle size={18} className="text-cyan" />
          <h4 className="text-base font-bold text-text-primary">
            Interactive Knowledge Check (University Lab Quiz)
          </h4>
        </div>

        {!isCompleted && (
          <span className="text-xs font-mono text-cyan bg-cyan/10 px-2.5 py-0.5 rounded border border-cyan/20">
            Question {currentIdx + 1} of {CASE_STUDY_QUIZ_QUESTIONS.length}
          </span>
        )}
      </div>

      {!isCompleted ? (
        <div className="space-y-4">
          {/* Question Prompt */}
          <div className="space-y-1">
            <span className="text-[10px] font-bold text-text-muted uppercase tracking-wider">
              Topic: {question.topic}
            </span>
            <h5 className="text-sm md:text-base font-semibold text-text-primary leading-relaxed">
              {question.question}
            </h5>
          </div>

          {/* Answer Options */}
          <div className="space-y-2">
            {question.options.map((option, idx) => {
              const isSelected = selectedOption === idx;
              const isCorrect = idx === question.correctIndex;

              let style = 'bg-surface-dark border-border-subtle text-text-secondary hover:text-text-primary hover:bg-surface-card';
              if (isAnswerSubmitted) {
                if (isCorrect) {
                  style = 'bg-emerald-500/20 border-emerald-500 text-emerald-200 font-semibold';
                } else if (isSelected) {
                  style = 'bg-red-500/20 border-red-500 text-red-200';
                }
              } else if (isSelected) {
                style = 'bg-cyan/15 border-cyan text-text-primary font-bold shadow-[0_0_8px_rgba(0,217,255,0.2)]';
              }

              return (
                <button
                  key={idx}
                  onClick={() => handleSelectOption(idx)}
                  className={`w-full p-3 rounded-xl border text-left text-xs transition-all flex items-start gap-2.5 ${style}`}
                >
                  <span className="font-mono text-[11px] font-bold mt-0.5 uppercase">
                    {String.fromCharCode(65 + idx)}.
                  </span>
                  <span className="leading-relaxed flex-1">{option}</span>
                  {isAnswerSubmitted && isCorrect && (
                    <CheckCircle2 size={15} className="text-emerald-400 flex-shrink-0 mt-0.5" />
                  )}
                  {isAnswerSubmitted && isSelected && !isCorrect && (
                    <XCircle size={15} className="text-red-400 flex-shrink-0 mt-0.5" />
                  )}
                </button>
              );
            })}
          </div>

          {/* Explanation Box After Answering */}
          {isAnswerSubmitted && (
            <div className="bg-surface-dark rounded-xl p-3.5 border border-border-subtle space-y-1 text-xs">
              <span className="font-bold text-cyan uppercase tracking-wider text-[10px] block">
                Educational Explanation:
              </span>
              <p className="text-text-secondary leading-relaxed">{question.explanation}</p>
            </div>
          )}

          {/* Quiz Action Buttons */}
          <div className="flex items-center justify-between pt-2 border-t border-border-subtle/60">
            <span className="text-xs text-text-muted font-mono">
              Score: <span className="text-emerald-400 font-bold">{score}</span> / {currentIdx}
            </span>

            {!isAnswerSubmitted ? (
              <button
                onClick={handleSubmit}
                disabled={selectedOption === null}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all ${
                  selectedOption === null
                    ? 'opacity-40 cursor-not-allowed bg-surface-dark text-text-muted border border-border-subtle'
                    : 'bg-cyan text-surface-dark font-black hover:bg-cyan-300 shadow-[0_0_12px_rgba(0,217,255,0.3)]'
                }`}
              >
                Submit Answer
              </button>
            ) : (
              <button
                onClick={handleNext}
                className="px-4 py-2 rounded-xl text-xs font-bold bg-cyan text-surface-dark font-black hover:bg-cyan-300 shadow-[0_0_12px_rgba(0,217,255,0.3)] flex items-center gap-1.5 transition-all"
              >
                <span>{currentIdx < CASE_STUDY_QUIZ_QUESTIONS.length - 1 ? 'Next Question' : 'View Final Score'}</span>
                <ArrowRight size={14} />
              </button>
            )}
          </div>
        </div>
      ) : (
        /* Quiz Completion Scorecard */
        <div className="text-center py-6 space-y-4 max-w-md mx-auto">
          <div className="w-14 h-14 rounded-full bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 flex items-center justify-center mx-auto shadow-[0_0_20px_rgba(34,197,94,0.3)]">
            <Award size={28} />
          </div>

          <div>
            <h5 className="text-lg font-bold text-text-primary">Quiz Complete!</h5>
            <p className="text-xs text-text-secondary mt-1">
              You correctly answered{' '}
              <span className="font-bold text-emerald-400 text-sm">
                {score} of {CASE_STUDY_QUIZ_QUESTIONS.length}
              </span>{' '}
              questions ({Math.round((score / CASE_STUDY_QUIZ_QUESTIONS.length) * 100)}%).
            </p>
          </div>

          <button
            onClick={handleRestart}
            className="px-4 py-2 rounded-xl bg-cyan text-surface-dark font-bold text-xs flex items-center gap-1.5 mx-auto hover:bg-cyan-300 transition-colors"
          >
            <RotateCcw size={13} />
            <span>Retake Knowledge Check</span>
          </button>
        </div>
      )}
    </div>
  );
};
