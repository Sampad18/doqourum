'use client';

import { useState } from 'react';
import { useStore } from '@/lib/store';
import { motion, AnimatePresence } from 'framer-motion';
import { ASSESSMENT_QUESTIONS } from '@/lib/scoring';
import { ArrowRight, ArrowLeft, Brain } from 'lucide-react';

const SCALE_LABELS = [
  { value: 1, label: 'Hardly ever' },
  { value: 2, label: 'Rarely' },
  { value: 3, label: 'Sometimes' },
  { value: 4, label: 'Often' },
  { value: 5, label: 'Almost always' },
];

export function AssessmentFlow() {
  const { setPhase, setAssessmentAnswers, completeAssessment } = useStore();
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const question = ASSESSMENT_QUESTIONS[currentQ];
  const totalQuestions = ASSESSMENT_QUESTIONS.length;
  const progress = ((currentQ + 1) / totalQuestions) * 100;

  const handleAnswer = (value: number) => {
    const newAnswers = { ...answers, [question.id]: value };
    setAnswers(newAnswers);

    // Auto-advance after a brief delay
    setTimeout(() => {
      if (currentQ < totalQuestions - 1) {
        setCurrentQ(currentQ + 1);
      }
    }, 300);
  };

  const handleComplete = () => {
    const answerArray = Object.entries(answers).map(([questionId, value]) => ({
      questionId,
      value,
    }));
    setAssessmentAnswers(answerArray);
    completeAssessment();
  };

  const handleBack = () => {
    if (currentQ > 0) setCurrentQ(currentQ - 1);
    else setPhase('onboarding');
  };

  const isLastQuestion = currentQ === totalQuestions - 1;
  const hasCurrentAnswer = answers[question.id] !== undefined;

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <div className="px-8 pt-8">
        <div className="max-w-2xl mx-auto">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#6c5ce7] to-[#a29bfe] flex items-center justify-center">
              <Brain className="w-5 h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg font-semibold">Social Connection Assessment</h1>
              <p className="text-sm text-[#6a6a85]">
                UCLA-3 inspired · Completely private
              </p>
            </div>
          </div>

          <div className="flex items-center justify-between mb-2">
            <span className="text-sm text-[#6a6a85]">
              Question {currentQ + 1} of {totalQuestions}
            </span>
            <span className="text-sm text-[#6a6a85]">
              {Math.round(progress)}%
            </span>
          </div>
          <div className="progress-bar">
            <div
              className="progress-bar-fill"
              style={{
                width: `${progress}%`,
                background: 'var(--gradient-primary)',
              }}
            />
          </div>
        </div>
      </div>

      {/* Question */}
      <div className="flex-1 flex items-center px-8 py-12">
        <div className="w-full max-w-2xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentQ}
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -30 }}
              transition={{ duration: 0.3 }}
            >
              <div className="mb-3">
                <span className="text-xs font-mono text-[#6c5ce7] uppercase tracking-wider">
                  {question.category}
                </span>
              </div>
              <h2 className="text-2xl lg:text-3xl font-bold mb-10 leading-snug">
                {question.text}
              </h2>

              <div className="space-y-3">
                {SCALE_LABELS.map((option) => (
                  <button
                    key={option.value}
                    onClick={() => handleAnswer(option.value)}
                    className={`w-full p-4 rounded-xl border text-left transition-all flex items-center gap-4 ${
                      answers[question.id] === option.value
                        ? 'border-[#6c5ce7] bg-[#6c5ce7]/10'
                        : 'border-[#2a2a45] bg-[#1a1a2e] hover:border-[#6c5ce7]/50'
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-bold ${
                        answers[question.id] === option.value
                          ? 'bg-[#6c5ce7] text-white'
                          : 'bg-[#2a2a45] text-[#a0a0b8]'
                      }`}
                    >
                      {option.value}
                    </div>
                    <span className="font-medium">{option.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Navigation */}
      <div className="px-8 py-8">
        <div className="max-w-2xl mx-auto flex items-center justify-between">
          <button
            onClick={handleBack}
            className="btn-secondary px-6 py-3 flex items-center gap-2"
          >
            <ArrowLeft className="w-4 h-4" />
            Back
          </button>

          {isLastQuestion && hasCurrentAnswer ? (
            <button
              onClick={handleComplete}
              className="btn-primary px-8 py-3 flex items-center gap-2"
            >
              See My Results
              <ArrowRight className="w-4 h-4" />
            </button>
          ) : (
            <div className="text-sm text-[#6a6a85]">
              Select an answer to continue
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
